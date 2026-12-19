export type Cell = [number, number];
export type Change = { cell: Cell; status: number };

export type Step = {
  line: number;
  board: number[][];
  changes: Change[];
  phase: "scan" | "apply" | "complete";
  current: Cell | null;
  neighbor: Cell | null;
  live: number;
  dead: number;
  checked: number;
  applied: number;
  message: string;
};

const neighbours: Cell[] = [
  [-1, -1], [0, -1], [1, -1], [1, 0],
  [1, 1], [0, 1], [-1, 1], [-1, 0],
];

export function buildSteps(input: number[][]): Step[] {
  const board = input.map((row) => [...row]);
  const changes: Change[] = [];
  const steps: Step[] = [];
  const m = board.length;
  const n = board[0].length;
  let phase: Step["phase"] = "scan";
  let current: Cell | null = null;
  let neighbor: Cell | null = null;
  let live = 0;
  let dead = 0;
  let checked = 0;
  let applied = 0;

  function add(line: number, message: string) {
    steps.push({
      line, board: board.map((row) => [...row]),
      changes: changes.map(({ cell, status }) => ({ cell: [...cell] as Cell, status })),
      phase, current: current ? [...current] as Cell : null,
      neighbor: neighbor ? [...neighbor] as Cell : null,
      live, dead, checked, applied, message,
    });
  }

  add(7, `Board size: ${m} × ${n}. No changes are pending.`);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      current = [i, j];
      neighbor = null;
      live = 0;
      dead = 0;
      add(22, `Inspect cell (${i}, ${j}), currently ${board[i][j] === 1 ? "alive" : "dead"}.`);

      for (const [nr, nc] of neighbours) {
        const r = i + nr;
        const c = j + nc;
        if (r < 0 || r >= m || c < 0 || c >= n) continue;
        neighbor = [r, c];
        if (board[r][c] === 1) {
          live++;
          add(29, `Neighbor (${r}, ${c}) is alive; live = ${live}.`);
        } else {
          dead++;
          add(31, `Neighbor (${r}, ${c}) is dead; dead = ${dead}.`);
        }
      }

      neighbor = null;
      checked++;
      if (board[i][j] === 1 && (live < 2 || live > 3)) {
        changes.push({ cell: [i, j], status: 0 });
        add(34, `Cell (${i}, ${j}) has ${live} live neighbors. Queue its death.`);
      } else if (board[i][j] === 0 && live === 3) {
        changes.push({ cell: [i, j], status: 1 });
        add(36, `Cell (${i}, ${j}) has exactly 3 live neighbors. Queue its birth.`);
      } else {
        add(33, `Cell (${i}, ${j}) stays ${board[i][j] === 1 ? "alive" : "dead"} with ${live} live neighbors.`);
      }
    }
  }

  phase = "apply";
  current = null;
  neighbor = null;
  add(38, `Scan complete. Apply ${changes.length} queued change${changes.length === 1 ? "" : "s"} to the original board.`);
  for (const { cell: [i, j], status } of changes) {
    current = [i, j];
    board[i][j] = status;
    applied++;
    add(39, `Write ${status} to cell (${i}, ${j}).`);
  }
  phase = "complete";
  current = null;
  add(0, "One generation is complete. The original board has been modified in place.");
  return steps;
}
