export type Edge = [number, number, number];

export type Input = {
  times: Edge[];
  n: number;
  k: number;
};

export type Step = {
  line: number;
  message: string;
  graph: [number, number][][];
  distances: number[];
  heap: [number, number][];
  currentNode: number | null;
  currentTime: number | null;
  neighbor: number | null;
  weight: number | null;
  candidate: number | null;
  activeEdge: Edge | null;
  maximum: number | null;
  result: number | null;
};

export function parseInput(timesText: string, nText: string, kText: string): Input {
  const n = Number(nText);
  const k = Number(kText);

  if (!/^\d+$/.test(nText.trim()) || !Number.isInteger(n) || n < 1 || n > 8) {
    throw new Error("Enter a whole number of nodes from 1 to 8.");
  }

  if (!/^\d+$/.test(kText.trim()) || !Number.isInteger(k) || k < 1 || k > n) {
    throw new Error(`Start node k must be a whole number from 1 to ${n}.`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(timesText);
  } catch {
    throw new Error("Enter times as JSON, for example [[2,1,1],[2,3,1]].");
  }

  if (!Array.isArray(parsed) || parsed.length > 20) {
    throw new Error("Enter a list with at most 20 directed edges.");
  }

  const times: Edge[] = [];
  for (const edge of parsed) {
    if (
      !Array.isArray(edge) ||
      edge.length !== 3 ||
      !Number.isInteger(edge[0]) ||
      edge[0] < 1 ||
      edge[0] > n ||
      !Number.isInteger(edge[1]) ||
      edge[1] < 1 ||
      edge[1] > n ||
      !Number.isInteger(edge[2]) ||
      edge[2] < 0 ||
      edge[2] > 100
    ) {
      throw new Error(`Each edge must be [from, to, weight], with nodes 1–${n} and weight 0–100.`);
    }

    times.push([edge[0], edge[1], edge[2]]);
  }

  return { times, n, k };
}

function compareHeapEntries([timeA, nodeA]: [number, number], [timeB, nodeB]: [number, number]) {
  return timeA - timeB || nodeA - nodeB;
}

export function buildSteps({ times, n, k }: Input): Step[] {
  const steps: Step[] = [];
  const graph = Array.from({ length: n }, () => [] as [number, number][]);
  const distances = Array<number>(n).fill(Infinity);
  const heap: [number, number][] = [];
  let currentNode: number | null = null;
  let currentTime: number | null = null;
  let neighbor: number | null = null;
  let weight: number | null = null;
  let candidate: number | null = null;
  let activeEdge: Edge | null = null;
  let maximum: number | null = null;
  let result: number | null = null;

  function add(line: number, message: string) {
    steps.push({
      line,
      message,
      graph: graph.map((row) => row.map(([node, time]) => [node, time])),
      distances: [...distances],
      heap: heap.map(([time, node]) => [time, node]),
      currentNode,
      currentTime,
      neighbor,
      weight,
      candidate,
      activeEdge: activeEdge ? [...activeEdge] as Edge : null,
      maximum,
      result,
    });
  }

  add(3, "Create an empty list of outgoing edges for each node.");
  for (const [u, v, w] of times) {
    currentNode = u;
    neighbor = v;
    weight = w;
    activeEdge = [u, v, w];
    add(5, `Read directed edge ${u} → ${v} with travel time ${w}.`);
    graph[u - 1].push([v, w]);
    add(6, `Add [${v}, ${w}] to graph[${u}].`);
  }

  currentNode = null;
  neighbor = null;
  weight = null;
  activeEdge = null;
  add(8, "Initialize every distance to infinity.");
  distances[k - 1] = 0;
  add(9, `Set the source distance d(${k}) to 0.`);
  heap.push([0, k]);
  add(11, `Push (0, ${k}) into the min heap.`);

  while (heap.length) {
    add(12, "The heap is not empty; take its smallest entry.");
    const [t1, n1] = heap.shift()!;
    currentNode = n1;
    currentTime = t1;
    neighbor = null;
    weight = null;
    candidate = null;
    activeEdge = null;
    add(13, `Pop (${t1}, ${n1}) from the min heap.`);

    add(15, `Compare popped time ${t1} with d(${n1}) = ${distances[n1 - 1]}.`);
    if (t1 > distances[n1 - 1]) {
      add(16, `Skip stale entry (${t1}, ${n1}); a shorter path already exists.`);
      continue;
    }

    for (const [n2, t2] of graph[n1 - 1]) {
      neighbor = n2;
      weight = t2;
      candidate = null;
      activeEdge = [n1, n2, t2];
      add(18, `Inspect edge ${n1} → ${n2} (weight ${t2}).`);
      const dist = t1 + t2;
      candidate = dist;
      add(19, `Candidate arrival time: ${t1} + ${t2} = ${dist}.`);
      add(21, `Compare candidate ${dist} with d(${n2}) = ${distances[n2 - 1]}.`);

      if (dist >= distances[n2 - 1]) {
        add(22, `Keep d(${n2}); candidate ${dist} is not shorter.`);
        continue;
      }

      distances[n2 - 1] = dist;
      add(24, `Update d(${n2}) to ${dist}.`);
      heap.push([dist, n2]);
      heap.sort(compareHeapEntries);
      add(25, `Push (${dist}, ${n2}) into the min heap.`);
    }
  }

  currentNode = null;
  currentTime = null;
  neighbor = null;
  weight = null;
  candidate = null;
  activeEdge = null;
  maximum = Math.max(...distances);
  add(27, `Take the largest distance: ${maximum === Infinity ? "∞" : maximum}.`);
  result = maximum === Infinity ? -1 : maximum;
  add(28, result === -1 ? "Return -1: at least one node is unreachable." : `Return ${result}: the signal reaches every node by time ${result}.`);
  return steps;
}
