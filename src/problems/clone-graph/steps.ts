export type Graph = number[][];
export type Step = {
  line: number;
  message: string;
  current: number | null;
  neighbor: number | null;
  stack: number[];
  clones: number[];
  links: [number, number][];
  phase: "start" | "dfs" | "complete";
};

export function parseGraph(value: string): Graph {
  let parsed: unknown;
  try { parsed = JSON.parse(value); } catch { throw new Error('Enter an adjacency list as JSON, for example [[2,4],[1,3],[2,4],[1,3]].'); }
  if (!Array.isArray(parsed) || parsed.length > 8 || !parsed.every((row) => Array.isArray(row))) {
    throw new Error("Enter an adjacency list with 0–8 nodes. Use [] for an empty graph.");
  }
  const graph = parsed as unknown[][];
  const size = graph.length;
  for (let i = 0; i < size; i++) {
    const row = graph[i];
    if (!row.every((v) => Number.isInteger(v) && Number(v) >= 1 && Number(v) <= size && Number(v) !== i + 1) || new Set(row).size !== row.length) {
      throw new Error(`Node ${i + 1} needs unique neighbor values from 1 to ${size}, excluding itself.`);
    }
    for (const neighbor of row) {
      if (!graph[Number(neighbor) - 1].includes(i + 1)) {
        throw new Error(`Edges must be undirected: ${i + 1} and ${neighbor} must list each other.`);
      }
    }
  }
  if (size) {
    const seen = new Set<number>([1]);
    const queue = [1];
    for (const node of queue) for (const neighbor of graph[node - 1]) {
      const next = Number(neighbor);
      if (!seen.has(next)) { seen.add(next); queue.push(next); }
    }
    if (seen.size !== size) throw new Error("All nodes must be connected to node 1.");
  }
  return graph as Graph;
}

export function buildSteps(graph: Graph): Step[] {
  const steps: Step[] = [];
  const clones = new Set<number>();
  const links: [number, number][] = [];
  const stack: number[] = [];
  let current: number | null = null;
  let neighbor: number | null = null;
  let phase: Step["phase"] = "start";
  const add = (line: number, message: string) => steps.push({line, message, current, neighbor, stack: [...stack], clones: [...clones], links: links.map(([a,b]) => [a,b]), phase});

  add(12, "Create an empty map from original nodes to their copies.");
  if (!graph.length) {
    phase = "complete";
    add(25, "The input node is None, so return None. The clone is empty.");
    return steps;
  }
  phase = "dfs";
  add(25, "Call dfs(node) from node 1.");
  function dfs(node: number) {
    stack.push(node);
    current = node;
    neighbor = null;
    add(14, `Enter dfs(${node}).`);
    add(15, `Check whether node ${node} already has a copy.`);
    if (clones.has(node)) {
      add(16, `Node ${node} is in nodes; return its existing copy. This closes a cycle without recursing again.`);
      stack.pop();
      current = stack.at(-1) ?? null;
      return;
    }
    clones.add(node);
    add(18, `Create a separate Node(${node}).`);
    add(19, `Store original ${node} → copy ${node} before visiting neighbors.`);
    for (const next of graph[node - 1]) {
      current = node;
      neighbor = next;
      add(20, `Read neighbor ${next} of node ${node}.`);
      add(21, `Call dfs(${next}) before appending its returned copy.`);
      dfs(next);
      current = node;
      neighbor = next;
      links.push([node, next]);
      add(21, `Append copy ${next} to copy ${node}.neighbors.`);
    }
    current = node;
    neighbor = null;
    add(23, `Return the completed copy of node ${node}.`);
    stack.pop();
    current = stack.at(-1) ?? null;
  }
  dfs(1);
  phase = "complete";
  current = null;
  neighbor = null;
  add(25, `Return the cloned graph rooted at node 1. ${clones.size} distinct nodes copied.`);
  return steps;
}
