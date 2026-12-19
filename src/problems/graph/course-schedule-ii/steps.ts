export type Input = {
  numCourses: number;
  prerequisites: [number, number][];
};

export type Step = {
  line: number;
  message: string;
  graph: number[][];
  safe: number[];
  visiting: number[];
  stack: number[];
  current: number | null;
  neighbor: number | null;
  edge: [number, number] | null;
  order: number[];
  result: number[] | null;
};

export function parseInput(coursesText: string, prerequisitesText: string): Input {
  const numCourses = Number(coursesText);

  if (!/^\d+$/.test(coursesText.trim()) || !Number.isInteger(numCourses) || numCourses < 1 || numCourses > 8) {
    throw new Error("Enter a whole number of courses from 1 to 8.");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(prerequisitesText);
  } catch {
    throw new Error("Enter prerequisites as JSON, for example [[1,0],[2,1]].");
  }

  if (!Array.isArray(parsed) || parsed.length > 20) {
    throw new Error("Enter a list with at most 20 prerequisite pairs.");
  }

  const prerequisites: [number, number][] = [];
  for (const pair of parsed) {
    if (
      !Array.isArray(pair) ||
      pair.length !== 2 ||
      !pair.every((course) => Number.isInteger(course) && course >= 0 && course < numCourses)
    ) {
      throw new Error(`Each pair must contain two course numbers from 0 to ${numCourses - 1}.`);
    }
    prerequisites.push([pair[0], pair[1]]);
  }

  return { numCourses, prerequisites };
}

export function buildSteps({ numCourses, prerequisites }: Input): Step[] {
  const steps: Step[] = [];
  const graph = Array.from({ length: numCourses }, () => [] as number[]);
  const safe = new Set<number>();
  const visiting = new Set<number>();
  const order: number[] = [];
  const stack: number[] = [];
  let current: number | null = null;
  let neighbor: number | null = null;
  let edge: [number, number] | null = null;
  let result: number[] | null = null;

  function add(line: number, message: string) {
    steps.push({
      line,
      message,
      graph: graph.map((row) => [...row]),
      safe: [...safe],
      visiting: [...visiting],
      stack: [...stack],
      current,
      neighbor,
      edge,
      order: [...order],
      result: result === null ? null : [...result],
    });
  }

  add(3, "Create an empty prerequisite list for each course.");
  for (const [a, b] of prerequisites) {
    current = a;
    neighbor = b;
    edge = [a, b];
    add(5, `Read [${a}, ${b}]: course ${a} requires course ${b}.`);
    graph[a].push(b);
    add(6, `Add ${b} to graph[${a}].`);
  }

  current = null;
  neighbor = null;
  edge = null;
  add(8, "Start with an empty course order.");
  add(9, "Start with empty safe and visiting sets.");

  function dfs(i: number): boolean {
    stack.push(i);
    current = i;
    neighbor = null;
    edge = null;
    add(11, `Enter dfs(${i}).`);
    add(12, `Check whether course ${i} is already safe.`);

    if (safe.has(i)) {
      add(13, `Course ${i} is already in order; do not append it again.`);
      stack.pop();
      current = stack.at(-1) ?? null;
      return true;
    }

    add(14, `Check whether course ${i} is already on the DFS path.`);
    if (visiting.has(i)) {
      add(15, `Course ${i} is already visiting: a cycle prevents a valid order.`);
      stack.pop();
      current = stack.at(-1) ?? null;
      return false;
    }

    visiting.add(i);
    add(17, `Mark course ${i} as visiting.`);

    for (const j of graph[i]) {
      current = i;
      neighbor = j;
      edge = [i, j];
      add(18, `Inspect prerequisite ${j} of course ${i}.`);
      add(19, `Call dfs(${j}).`);

      if (!dfs(j)) {
        current = i;
        neighbor = j;
        edge = [i, j];
        add(20, `Prerequisite ${j} has a cycle; return False from dfs(${i}).`);
        stack.pop();
        current = stack.at(-1) ?? null;
        return false;
      }
    }

    current = i;
    neighbor = null;
    edge = null;
    visiting.delete(i);
    add(22, `All prerequisites of ${i} are safe; remove it from visiting.`);
    safe.add(i);
    add(23, `Mark course ${i} safe.`);
    order.push(i);
    add(24, `Append course ${i} after its prerequisites: [${order.join(", ")}].`);
    add(25, `Return True from dfs(${i}).`);
    stack.pop();
    current = stack.at(-1) ?? null;
    return true;
  }

  for (let i = 0; i < numCourses; i++) {
    current = i;
    neighbor = null;
    edge = null;
    add(27, `Check course ${i}, including any disconnected component.`);
    add(28, `Call dfs(${i}).`);

    if (!dfs(i)) {
      current = null;
      neighbor = null;
      edge = null;
      result = [];
      add(29, "Return []: a prerequisite cycle makes every order invalid.");
      return steps;
    }
  }

  current = null;
  neighbor = null;
  edge = null;
  result = [...order];
  add(31, `Return order: [${order.join(", ")}].`);
  return steps;
}
