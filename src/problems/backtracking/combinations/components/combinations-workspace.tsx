"use client";

import { Button } from "@/components/ui/button";
import { PythonCodePanel } from "@/components/code/python-code-panel";
import { WorkspaceStats } from "@/components/problems/workspace-stats";
import { pythonCode } from "../code";
import type { Input, Step } from "../steps";

type Props = {
  input: Input;
  steps: Step[];
  position: number;
  playing: boolean;
  onMove: (position: number) => void;
  onPlay: () => void;
};

function formatNumbers(numbers: number[]) {
  return `[${numbers.join(", ")}]`;
}

export function CombinationsWorkspace({
  input,
  steps,
  position,
  playing,
  onMove,
  onPlay,
}: Props) {
  const step = steps[position];
  const atEnd = position === steps.length - 1;
  const selected = new Set(step.nums);

  return (
    <div className="overflow-hidden rounded-xl border bg-[#111111] shadow-2xl shadow-black/20">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b bg-white/[0.025] px-5 py-4 font-mono text-xs">
        <span className="text-neutral-300">◇ combinations.py</span>
        <span className="text-muted-foreground">
          step {String(position + 1).padStart(3, "0")}/
          {String(steps.length).padStart(3, "0")}{" "}
          <span className="ml-4 text-neutral-300">
            ● {atEnd ? "COMPLETE" : playing ? "RUNNING" : "PAUSED"}
          </span>
        </span>
      </header>

      <div className="grid xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_210px]">
        <section
          aria-label="Python solution"
          className="min-w-0 border-b xl:border-r xl:border-b-0"
        >
          <PythonCodePanel
            code={pythonCode}
            activeLine={step.line}
            height="h-[650px]"
          />
        </section>

        <section
          aria-label="Combination choices and recursion"
          className="min-w-0 border-b xl:border-r xl:border-b-0"
        >
          <div
            className="h-[650px] overflow-auto p-5 sm:p-7"
            tabIndex={0}
            style={{
              backgroundImage: "radial-gradient(#303030 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          >
            <h3 className="mb-3 font-mono text-xs text-neutral-300">
              numbers · 1 through {input.n}
            </h3>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: input.n }, (_, index) => index + 1).map(
                (number) => {
                  const isChoice = step.choice === number;
                  const isSelected = selected.has(number);
                  const color = isChoice
                    ? "border-amber-400 bg-amber-500/20 text-amber-100"
                    : isSelected
                      ? "border-violet-400 bg-violet-500/20 text-violet-100"
                      : number < step.start
                        ? "border-neutral-800 bg-neutral-900/50 text-neutral-600"
                        : "border-neutral-600 bg-neutral-900 text-neutral-200";

                  return (
                    <div
                      key={number}
                      className={`flex size-11 items-center justify-center rounded-lg border font-mono text-sm ${color}`}
                    >
                      {number}
                    </div>
                  );
                },
              )}
            </div>

            <div className="mt-5 rounded-lg border border-violet-500/30 bg-violet-500/[0.06] p-4">
              <h3 className="mb-3 font-mono text-xs text-violet-200">
                nums · current combination
              </h3>
              <div className="flex min-h-9 flex-wrap items-center gap-2 font-mono text-sm">
                <span className="text-neutral-500">[</span>
                {step.nums.map((number) => (
                  <span
                    key={number}
                    className="rounded border border-violet-500/40 bg-violet-500/15 px-2 py-1 text-violet-100"
                  >
                    {number}
                  </span>
                ))}
                <span className="text-neutral-500">]</span>
              </div>
              <p className="mt-3 font-mono text-xs text-neutral-400">
                {step.nums.length}/{input.k} selected · next start ={" "}
                {step.start}
              </p>
            </div>

            <div className="mt-4 rounded-lg border border-neutral-800 bg-black/30 p-4">
              <h3 className="mb-3 font-mono text-xs text-neutral-300">
                recursive call path
              </h3>
              {step.stack.length ? (
                <ol className="space-y-2">
                  {step.stack.map((frame, index) => (
                    <li
                      key={index}
                      className="rounded border border-neutral-800 bg-neutral-900/70 px-3 py-2 font-mono text-xs text-neutral-300"
                      style={{ marginLeft: Math.min(index, 5) * 10 }}
                    >
                      backtrack({formatNumbers(frame.nums)}, {frame.start})
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="font-mono text-xs text-neutral-500">empty</p>
              )}
            </div>

            <div className="mt-4 rounded-lg border border-neutral-800 bg-black/30 p-4">
              <h3 className="mb-3 font-mono text-xs text-neutral-300">
                result · {step.result.length} combinations
              </h3>
              {step.result.length ? (
                <div className="flex flex-wrap gap-2">
                  {step.result.map((combination, index) => (
                    <span
                      key={index}
                      className={`rounded border px-2 py-1 font-mono text-xs ${
                        index === step.result.length - 1 && step.line === 7
                          ? "border-emerald-400 bg-emerald-500/15 text-emerald-100"
                          : "border-neutral-700 bg-neutral-900 text-neutral-200"
                      }`}
                    >
                      {formatNumbers(combination)}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="font-mono text-xs text-neutral-500">
                  No combinations saved yet
                </p>
              )}
            </div>

            <p
              aria-live="polite"
              className="mt-5 font-mono text-xs leading-6 text-neutral-300"
            >
              <span className="mr-2 rounded border border-neutral-500/50 px-2 py-1">
                L{step.line}
              </span>
              {step.message}
            </p>
          </div>
        </section>

        <WorkspaceStats>
          <section>
            <h3 className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">
              Backtracking state
            </h3>
            <dl className="space-y-3 font-mono text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">n</dt>
                <dd>{input.n}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">k</dt>
                <dd>{input.k}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">start</dt>
                <dd>{step.start}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">i</dt>
                <dd>{step.choice ?? "—"}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">depth</dt>
                <dd>{step.stack.length}</dd>
              </div>
            </dl>
          </section>
          <section>
            <h3 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              Progress
            </h3>
            <p className="font-mono text-sm">
              {step.result.length} combinations saved
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              {step.complete
                ? "All combinations returned"
                : "Exploring choices"}
            </p>
          </section>
        </WorkspaceStats>
      </div>

      <footer className="flex flex-wrap items-center gap-3 border-t bg-white/[0.025] p-4">
        <Button variant="outline" size="sm" onClick={() => onMove(0)}>
          Reset
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={position === 0}
          onClick={() => onMove(position - 1)}
        >
          ← Back
        </Button>
        <Button size="sm" onClick={onPlay}>
          {playing ? "Pause" : atEnd ? "Replay" : "Play"}
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={atEnd}
          onClick={() => onMove(position + 1)}
        >
          Next →
        </Button>
        <label className="flex min-w-40 flex-1 items-center gap-3 text-xs text-muted-foreground">
          Timeline
          <input
            aria-label="Timeline position"
            className="w-full accent-neutral-400"
            type="range"
            min="0"
            max={steps.length - 1}
            value={position}
            onChange={(event) => onMove(Number(event.target.value))}
          />
        </label>
      </footer>
    </div>
  );
}
