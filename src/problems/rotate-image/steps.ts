export type Cell = [number, number];

export type Step = {
  line: number;
  matrix: number[][];
  l: number;
  r: number;
  i: number | null;
  top: number | null;
  bottom: number | null;
  topLeft: number | null;
  from: Cell | null;
  to: Cell | null;
  cycle: Cell[];
  moves: number;
  message: string;
};

export function buildSteps(input: number[][]): Step[] {
  const matrix = input.map((row) => [...row]);
  const steps: Step[] = [];
  let l = 0;
  let r = matrix.length - 1;
  let i: number | null = null;
  let top: number | null = null;
  let bottom: number | null = null;
  let topLeft: number | null = null;
  let moves = 0;
  let cycle: Cell[] = [];

  const add = (line: number, message: string, from: Cell | null = null, to: Cell | null = null) => {
    steps.push({ line, matrix: matrix.map((row) => [...row]), l, r, i, top, bottom, topLeft, from, to, cycle: cycle.map((cell) => [...cell] as Cell), moves, message });
  };

  add(6, `Set l = 0 and r = ${r}, the outermost layer.`);
  while (l < r) {
    add(8, `Process the layer bounded by rows and columns ${l}–${r}.`);
    for (i = 0; i < r - l; i++) {
      add(9, `Start offset i = ${i} in this layer.`);
      top = l;
      bottom = r;
      const topCell: Cell = [top, l + i];
      const leftCell: Cell = [bottom - i, l];
      const bottomCell: Cell = [bottom, r - i];
      const rightCell: Cell = [top + i, r];
      cycle = [topCell, leftCell, bottomCell, rightCell];
      add(10, "Identify the four cells in this rotation cycle.");

      topLeft = matrix[topCell[0]][topCell[1]];
      add(12, `Save ${topLeft} from the top cell in topLeft.`, topCell);

      matrix[topCell[0]][topCell[1]] = matrix[leftCell[0]][leftCell[1]];
      moves++;
      add(14, "Move left → top.", leftCell, topCell);
      matrix[leftCell[0]][leftCell[1]] = matrix[bottomCell[0]][bottomCell[1]];
      moves++;
      add(15, "Move bottom → left.", bottomCell, leftCell);
      matrix[bottomCell[0]][bottomCell[1]] = matrix[rightCell[0]][rightCell[1]];
      moves++;
      add(16, "Move right → bottom.", rightCell, bottomCell);
      matrix[rightCell[0]][rightCell[1]] = topLeft;
      moves++;
      add(17, `Place saved value ${topLeft} on the right. This cycle is complete.`, null, rightCell);
    }
    i = null;
    top = null;
    bottom = null;
    topLeft = null;
    cycle = [];
    r -= 1;
    add(19, `Move the right and bottom boundary inward: r = ${r}.`);
    l += 1;
    add(20, `Move the left and top boundary inward: l = ${l}.`);
  }
  add(0, "Rotation complete. The matrix was modified in place.");
  return steps;
}
