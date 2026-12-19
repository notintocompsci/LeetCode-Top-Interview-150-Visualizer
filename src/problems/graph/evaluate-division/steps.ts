export type Input = {
  equations: [string, string][];
  values: number[];
  queries: [string, string][];
};

export type Edge = { from: string; to: string; weight: number };
export type QueueItem = { node: string; weight: number };

export type Step = {
  line: number;
  message: string;
  edges: Edge[];
  queryIndex: number;
  queue: QueueItem[];
  visited: string[];
  source: string | null;
  neighbor: string | null;
  weight: number | null;
  results: number[];
};

export function parseInput(
  equationsText: string,
  valuesText: string,
  queriesText: string,
): Input {
  let equations: unknown;
  let values: unknown;
  let queries: unknown;

  try {
    equations = JSON.parse(equationsText);
    values = JSON.parse(valuesText);
    queries = JSON.parse(queriesText);
  } catch {
    throw new Error(
      "Enter valid JSON arrays for equations, values, and queries.",
    );
  }

  const isPair = (pair: unknown): pair is [string, string] =>
    Array.isArray(pair) &&
    pair.length === 2 &&
    pair.every(
      (name) =>
        typeof name === "string" && /^[a-zA-Z][a-zA-Z0-9_]{0,11}$/.test(name),
    );

  if (
    !Array.isArray(equations) ||
    equations.length > 8 ||
    !equations.every(isPair)
  ) {
    throw new Error(
      "Use up to 8 equations, each a pair of short variable names.",
    );
  }
  if (
    !Array.isArray(values) ||
    values.length !== equations.length ||
    !values.every(
      (value) =>
        typeof value === "number" && Number.isFinite(value) && value > 0,
    )
  ) {
    throw new Error("Provide one positive finite value for each equation.");
  }
  if (!Array.isArray(queries) || queries.length > 8 || !queries.every(isPair)) {
    throw new Error(
      "Use up to 8 queries, each a pair of short variable names.",
    );
  }

  const names = new Set(equations.flat());
  if (names.size > 10) {
    throw new Error("Use at most 10 distinct equation variables.");
  }
  for (let i = 0; i < equations.length; i++) {
    if (equations[i][0] === equations[i][1]) {
      throw new Error("An equation must use two different variables.");
    }
    if (!Number.isFinite(1 / values[i])) {
      throw new Error("Values must have finite reciprocals.");
    }
  }

  return { equations, values, queries };
}

export function buildSteps(input: Input): Step[] {
  const steps: Step[] = [];
  const graph = new Map<string, QueueItem[]>();
  const edges: Edge[] = [];
  const results: number[] = [];
  let queryIndex = -1;
  let queue: QueueItem[] = [];
  let visited = new Set<string>();
  let source: string | null = null;
  let neighbor: string | null = null;
  let weight: number | null = null;

  function add(line: number, message: string) {
    steps.push({
      line,
      message,
      edges: edges.map((edge) => ({ ...edge })),
      queryIndex,
      queue: queue.map((item) => ({ ...item })),
      visited: [...visited],
      source,
      neighbor,
      weight,
      results: [...results],
    });
  }

  add(3, "Create an empty adjacency list.");
  input.equations.forEach(([a, b], i) => {
    const value = input.values[i];
    add(5, `Read equation ${a} / ${b} = ${value}.`);
    source = a;
    neighbor = b;
    add(6, `Unpack ${a} and ${b}.`);
    if (!graph.has(a)) graph.set(a, []);
    graph.get(a)!.push({ node: b, weight: value });
    edges.push({ from: a, to: b, weight: value });
    add(7, `Add ${a} → ${b} with weight ${value}.`);
    if (!graph.has(b)) graph.set(b, []);
    graph.get(b)!.push({ node: a, weight: 1 / value });
    edges.push({ from: b, to: a, weight: 1 / value });
    add(8, `Add reciprocal ${b} → ${a} with weight ${1 / value}.`);
  });

  input.queries.forEach(([src, target], i) => {
    queryIndex = i;
    queue = [];
    visited = new Set();
    source = src;
    neighbor = target;
    weight = null;
    add(10, `Start bfs(${src}, ${target}).`);
    add(11, `Check that both ${src} and ${target} exist in the graph.`);
    if (!graph.has(src) || !graph.has(target)) {
      results.push(-1);
      add(12, "A variable is unknown; return -1.");
      return;
    }

    add(14, "Create an empty queue.");
    add(15, "Create an empty visited set.");
    queue.push({ node: src, weight: 1 });
    add(16, `Enqueue ${src} with product 1.`);
    visited.add(src);
    add(17, `Mark ${src} visited.`);

    while (queue.length) {
      add(19, "Continue while the queue is nonempty.");
      const current = queue.shift()!;
      source = current.node;
      neighbor = null;
      weight = current.weight;
      add(20, `Dequeue ${source}; accumulated product is ${weight}.`);
      add(22, `Compare ${source} with target ${target}.`);
      if (source === target) {
        results.push(weight);
        add(23, `Found ${target}; return ${weight}.`);
        return;
      }
      for (const edge of graph.get(source)!) {
        neighbor = edge.node;
        add(25, `Inspect ${source} → ${neighbor} (× ${edge.weight}).`);
        add(26, `Check whether ${neighbor} was visited.`);
        if (!visited.has(neighbor)) {
          const product = weight * edge.weight;
          queue.push({ node: neighbor, weight: product });
          add(27, `Enqueue ${neighbor} with product ${product}.`);
          visited.add(neighbor);
          add(28, `Mark ${neighbor} visited.`);
        }
      }
    }
    source = null;
    neighbor = null;
    weight = null;
    results.push(-1);
    add(30, `No path to ${target}; return -1.`);
  });
  source = null;
  neighbor = null;
  weight = null;
  add(32, `Return [${results.join(", ")}].`);
  return steps;
}
