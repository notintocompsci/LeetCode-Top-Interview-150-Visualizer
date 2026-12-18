export type Cell = [number, number];
export type Phase = "border" | "bfs" | "final" | "complete";

export type Step = {
  line: number;
  board: string[][];
  queue: Cell[];
  visited: Cell[];
  phase: Phase;
  current: Cell | null;
  neighbor: Cell | null;
  processed: number;
  captured: number;
  restored: number;
  message: string;
};

const directions: Cell[] = [[-1, 0], [0, -1], [1, 0], [0, 1]];

export function buildSteps(input: string[][]): Step[] {
  const board = input.map((row) => [...row]);
  const m = board.length;
  const n = board[0].length;
  const queue: Cell[] = [];
  const visited: Cell[] = [];
  const steps: Step[] = [];
  let phase: Phase = "border";
  let current: Cell | null = null;
  let neighbor: Cell | null = null;
  let processed = 0;
  let captured = 0;
  let restored = 0;

  function add(line: number, message: string) {
    steps.push({
      line,
      board: board.map((row) => [...row]),
      queue: queue.map((cell) => [...cell] as Cell),
      visited: visited.map((cell) => [...cell] as Cell),
      phase,
      current: current ? [...current] as Cell : null,
      neighbor: neighbor ? [...neighbor] as Cell : null,
      processed, captured, restored, message,
    });
  }

  function markBorder(i: number, j: number, markLine: number, queueLine: number, visitLine: number) {
    current = [i, j];
    if (board[i][j] !== "O") return;
    board[i][j] = "T";
    add(markLine, `Border O at (${i}, ${j}) is safe; mark it T.`);
    queue.push([i, j]);
    add(queueLine, `Enqueue (${i}, ${j}) for breadth-first search.`);
    visited.push([i, j]);
    add(visitLine, `Add border cell (${i}, ${j}) to visited.`);
  }

  add(14, `Start with a ${m} × ${n} board and an empty queue.`);
  for (let i = 0; i < m; i++) {
    markBorder(i, 0, 18, 19, 20);
    markBorder(i, n - 1, 23, 24, 25);
  }
  for (let j = 0; j < n; j++) {
    markBorder(0, j, 29, 30, 31);
    markBorder(m - 1, j, 34, 35, 36);
  }

  phase = "bfs";
  current = null;
  add(38, `Border scan complete. ${queue.length} safe cell${queue.length === 1 ? "" : "s"} queued.`);
  while (queue.length > 0) {
    const [i, j] = queue.shift()!;
    current = [i, j];
    neighbor = null;
    processed++;
    add(39, `Dequeue (${i}, ${j}); inspect its four neighbors.`);
    for (const [dr, dc] of directions) {
      const r = i + dr;
      const c = j + dc;
      if (r < 0 || r >= m || c < 0 || c >= n) continue;
      neighbor = [r, c];
      add(44, `Check neighbor (${r}, ${c}).`);
      if (visited.some(([vr, vc]) => vr === r && vc === c) || board[r][c] !== "O") continue;
      board[r][c] = "T";
      add(45, `Connected O at (${r}, ${c}) is safe; mark it T.`);
      queue.push([r, c]);
      add(46, `Enqueue (${r}, ${c}).`);
    }
  }

  phase = "final";
  current = null;
  neighbor = null;
  add(48, "BFS complete. Capture remaining O cells and restore T cells.");
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      current = [i, j];
      if (board[i][j] === "O") {
        board[i][j] = "X";
        captured++;
        add(51, `Capture surrounded cell (${i}, ${j}): O → X.`);
      }
      if (board[i][j] === "T") {
        board[i][j] = "O";
        restored++;
        add(53, `Restore safe cell (${i}, ${j}): T → O.`);
      }
    }
  }
  phase = "complete";
  current = null;
  add(0, `Complete: ${captured} surrounded O cell${captured === 1 ? "" : "s"} captured.`);
  return steps;
}
