export type Input = {
  n: number;
  k: number;
};

export type Frame = {
  nums: number[];
  start: number;
};

export type Step = {
  line: number;
  message: string;
  nums: number[];
  start: number;
  choice: number | null;
  stack: Frame[];
  result: number[][];
  complete: boolean;
};

export function parseInput(nText: string, kText: string): Input {
  const n = Number(nText);
  const k = Number(kText);

  if (!/^\d+$/.test(nText.trim()) || !Number.isInteger(n) || n < 1 || n > 8) {
    throw new Error("Enter a whole number n from 1 to 8.");
  }

  if (!/^\d+$/.test(kText.trim()) || !Number.isInteger(k) || k < 1 || k > n) {
    throw new Error(`Enter a whole number k from 1 to ${n}.`);
  }

  return { n, k };
}

export function buildSteps({ n, k }: Input): Step[] {
  const steps: Step[] = [];
  const result: number[][] = [];
  const stack: Frame[] = [];
  let nums: number[] = [];
  let start = 1;
  let choice: number | null = null;
  let complete = false;

  function add(line: number, message: string) {
    steps.push({
      line,
      message,
      nums: [...nums],
      start,
      choice,
      stack: stack.map((frame) => ({ nums: [...frame.nums], start: frame.start })),
      result: result.map((combination) => [...combination]),
      complete,
    });
  }

  add(3, "Create an empty result list.");
  add(13, "Start backtrack([], 1).");

  function backtrack(current: number[], nextStart: number) {
    stack.push({ nums: [...current], start: nextStart });
    nums = [...current];
    start = nextStart;
    choice = null;
    add(5, `Enter backtrack([${current.join(", ")}], ${nextStart}).`);
    add(6, `Check length ${current.length} against k = ${k}.`);

    if (current.length === k) {
      result.push([...current]);
      add(7, `Save [${current.join(", ")}] as combination ${result.length}.`);
      add(8, "Return from the completed combination.");
      stack.pop();
      return;
    }

    if (nextStart > n) {
      add(10, `No choices remain from ${nextStart} through ${n}; return.`);
    }

    for (let i = nextStart; i <= n; i++) {
      nums = [...current];
      start = nextStart;
      choice = i;
      add(10, `Choose i = ${i} from ${nextStart} through ${n}.`);
      add(11, `Call backtrack([${[...current, i].join(", ")}], ${i + 1}).`);
      backtrack([...current, i], i + 1);
      nums = [...current];
      start = nextStart;
      choice = i;
      add(11, `Return to [${current.join(", ")}]; continue with the next choice.`);
    }

    stack.pop();
  }

  backtrack([], 1);
  nums = [];
  start = 1;
  choice = null;
  complete = true;
  add(14, `Return all ${result.length} combinations.`);
  return steps;
}
