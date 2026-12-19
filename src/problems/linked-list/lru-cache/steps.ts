export type Operation =
  | { type: "put"; key: number; value: number }
  | { type: "get"; key: number };

export type CacheEntry = { key: number; value: number };

export type Step = {
  line: number;
  operationIndex: number;
  operation: string;
  order: CacheEntry[];
  cache: CacheEntry[];
  focusKey: number | null;
  evictedKey: number | null;
  result: number | null;
  message: string;
};

export const defaultOperations: Operation[] = [
  { type: "put", key: 1, value: 1 },
  { type: "put", key: 2, value: 2 },
  { type: "get", key: 1 },
  { type: "put", key: 3, value: 3 },
  { type: "get", key: 2 },
  { type: "put", key: 4, value: 4 },
  { type: "get", key: 1 },
  { type: "get", key: 3 },
  { type: "get", key: 4 },
];

export function formatOperation(operation: Operation): string {
  return operation.type === "get"
    ? `get(${operation.key})`
    : `put(${operation.key}, ${operation.value})`;
}

export function parseOperations(input: string): Operation[] {
  const lines = input.split("\n").map((line) => line.trim()).filter(Boolean);
  if (lines.length === 0 || lines.length > 30) {
    throw new Error("Enter 1–30 operations, one per line.");
  }

  return lines.map((line, index) => {
    const get = /^get\s*\(\s*(-?\d+)\s*\)$/i.exec(line);
    const put = /^put\s*\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)$/i.exec(line);
    const numbers = get ? [get[1]] : put ? [put[1], put[2]] : null;
    if (!numbers || numbers.some((value) => !Number.isSafeInteger(Number(value)) || Math.abs(Number(value)) > 1e9)) {
      throw new Error(`Line ${index + 1}: use get(key) or put(key, value) with integers up to ±1 billion.`);
    }
    return get
      ? { type: "get", key: Number(get[1]) }
      : { type: "put", key: Number(put![1]), value: Number(put![2]) };
  });
}

export function buildSteps(capacity: number, operations: Operation[]): Step[] {
  const order: CacheEntry[] = [];
  const cache = new Map<number, CacheEntry>();
  const steps: Step[] = [];

  function add(
    line: number,
    operationIndex: number,
    operation: string,
    focusKey: number | null,
    message: string,
    result: number | null = null,
    evictedKey: number | null = null,
  ) {
    steps.push({
      line,
      operationIndex,
      operation,
      order: order.map((entry) => ({ ...entry })),
      cache: [...cache.values()].map((entry) => ({ ...entry })),
      focusKey,
      evictedKey,
      result,
      message,
    });
  }

  add(13, -1, "init", null, `Create an empty cache with capacity ${capacity}.`);

  operations.forEach((operation, operationIndex) => {
    const label = formatOperation(operation);
    const existing = cache.get(operation.key);

    if (operation.type === "get") {
      add(25, operationIndex, label, operation.key,
        existing ? `Key ${operation.key} is in the cache.` : `Key ${operation.key} is missing.`);

      if (!existing) {
        add(29, operationIndex, label, operation.key, "Cache miss. Return -1.", -1);
        return;
      }

      order.splice(order.findIndex((entry) => entry.key === operation.key), 1);
      add(26, operationIndex, label, operation.key, `Detach key ${operation.key} from its current position.`);
      order.push(existing);
      add(27, operationIndex, label, operation.key, `Move key ${operation.key} to the most recently used end.`);
      add(28, operationIndex, label, operation.key, `Return ${existing.value}.`, existing.value);
      return;
    }

    add(32, operationIndex, label, operation.key,
      existing ? `Key ${operation.key} exists. Replace its node.` : `Key ${operation.key} is new.`);

    if (existing) {
      order.splice(order.findIndex((entry) => entry.key === operation.key), 1);
      add(33, operationIndex, label, operation.key, `Detach the old node for key ${operation.key}.`);
    }

    const entry = { key: operation.key, value: operation.value };
    cache.set(entry.key, entry);
    add(34, operationIndex, label, entry.key, `Create a node for ${entry.key} → ${entry.value} and store it in the hash map.`);
    order.push(entry);
    add(35, operationIndex, label, entry.key, `Insert key ${entry.key} at the most recently used end.`);

    if (cache.size > capacity) {
      const lru = order[0];
      add(38, operationIndex, label, lru.key, `Capacity exceeded. Key ${lru.key} is least recently used.`);
      order.shift();
      add(39, operationIndex, label, lru.key, `Detach key ${lru.key} from the linked list.`, null, lru.key);
      cache.delete(lru.key);
      add(40, operationIndex, label, lru.key, `Delete key ${lru.key} from the hash map.`, null, lru.key);
    }
  });

  return steps;
}
