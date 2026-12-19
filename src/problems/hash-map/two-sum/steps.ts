export type Step = {
  line: number;
  index: number | null;
  complement: number | null;
  seen: [number, number][];
  result: [number, number] | null;
  message: string;
};

export function buildSteps(nums: number[], target: number): Step[] {
  const steps: Step[] = [];
  const seen = new Map<number, number>();
  const add = (
    line: number,
    index: number | null,
    complement: number | null,
    message: string,
    result: [number, number] | null = null,
  ) => steps.push({ line, index, complement, seen: [...seen], message, result });

  add(3, null, null, "Start with an empty hash map.");

  for (const [i, n] of nums.entries()) {
    add(5, i, null, `Visit nums[${i}] = ${n}.`);
    const diff = target - n;
    add(6, i, diff, `We need ${target} − (${n}) = ${diff}.`);
    add(8, i, diff, seen.has(diff)
      ? `${diff} is in the map at index ${seen.get(diff)}.`
      : `${diff} is not in the map yet.`);

    if (seen.has(diff)) {
      const result: [number, number] = [seen.get(diff)!, i];
      add(9, i, diff, `Found the pair! Return [${result.join(", ")}].`, result);
      return steps;
    }

    seen.set(n, i);
    add(11, i, diff, `Store seen[${n}] = ${i} for future lookups.`);
  }

  add(0, null, null, "No solution: no two distinct indices sum to the target.");
  return steps;
}
