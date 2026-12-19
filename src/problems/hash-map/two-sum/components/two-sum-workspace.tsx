"use client";

import { Button } from "@/components/ui/button";
import { PythonCodePanel } from "@/components/code/python-code-panel";
import { WorkspaceStats } from "@/components/problems/workspace-stats";
import { cn } from "@/lib/utils";
import { pythonCode } from "../code";
import type { Step } from "../steps";

type WorkspaceProps = {
  nums: number[];
  target: number;
  steps: Step[];
  position: number;
  playing: boolean;
  onMove: (position: number) => void;
  onPlay: () => void;
};

export function TwoSumWorkspace({
  nums,
  target,
  steps,
  position,
  playing,
  onMove,
  onPlay,
}: WorkspaceProps) {
  const step = steps[position];
  const lookups = steps
    .slice(0, position + 1)
    .filter((item) => item.line === 8).length;
  const stores = steps
    .slice(0, position + 1)
    .filter((item) => item.line === 11).length;
  const status = step.result
    ? "RETURNED"
    : position === steps.length - 1
      ? "NO PAIR"
      : playing
        ? "RUNNING"
        : "PAUSED";

  return (
    <div className="overflow-hidden rounded-xl border bg-[#111111] shadow-2xl shadow-black/20">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b bg-white/[0.025] px-5 py-4 font-mono text-xs">
        <span className="text-neutral-300">▧ two_sum.py</span>
        <span className="text-muted-foreground">
          step {String(position + 1).padStart(3, "0")}/
          {String(steps.length).padStart(3, "0")}
          <span className="ml-4 text-neutral-300">● {status}</span>
        </span>
      </header>

      <div className="grid xl:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_210px]">
        <section
          aria-label="Python solution"
          className="min-w-0 border-b py-6 xl:border-r xl:border-b-0"
        >
          <PythonCodePanel code={pythonCode} activeLine={step.line} />
        </section>

        <section
          aria-label="2D visualization canvas"
          className="min-w-0 border-b xl:border-r xl:border-b-0"
        >
          <div
            className="h-[430px] overflow-auto p-7 sm:p-9"
            tabIndex={0}
            aria-label="Scrollable array and hash map"
            style={{
              backgroundImage: "radial-gradient(#303030 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          >
            <div className="space-y-10">
              <div>
                <h4 className="mb-7 font-mono text-sm">
                  nums{" "}
                  <span className="text-xs text-muted-foreground">
                    list · {nums.length} items
                  </span>
                </h4>
                <div className="flex w-max gap-2 pb-2">
                  {nums.map((value, index) => (
                    <div key={index} className="relative text-center font-mono">
                      {step.index === index && (
                        <span className="absolute -top-6 left-0 right-0 text-xs text-neutral-300">
                          i ↓
                        </span>
                      )}
                      <div
                        className={cn(
                          "flex h-16 min-w-16 items-center justify-center rounded-md border-2 border-neutral-600 bg-neutral-900 px-2 text-sm transition-colors motion-reduce:transition-none",
                          step.index === index &&
                            "border-neutral-400 bg-neutral-500/20 text-neutral-200",
                          step.result?.includes(index) &&
                            "border-emerald-400 bg-emerald-500/20 text-emerald-200",
                        )}
                      >
                        {value}
                      </div>
                      <span className="mt-2 block text-xs text-neutral-500">
                        {index}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="mb-4 font-mono text-sm">
                  seen{" "}
                  <span className="text-xs text-muted-foreground">
                    hash map · value → index
                  </span>
                </h4>
                <div className="flex min-h-16 flex-wrap gap-2">
                  {step.seen.length === 0 ? (
                    <span className="rounded-md border border-dashed px-5 py-4 font-mono text-xs text-muted-foreground">
                      {"{}"} Empty map
                    </span>
                  ) : (
                    step.seen.map(([value, index]) => (
                      <div
                        key={value}
                        className={cn(
                          "h-fit rounded-md border bg-neutral-900 px-4 py-3 font-mono text-sm",
                          step.line === 11 &&
                            step.index === index &&
                            "border-neutral-400 bg-neutral-500/15",
                          step.complement === value &&
                            "border-emerald-400 bg-emerald-500/15 text-emerald-200",
                        )}
                      >
                        {value} <span className="text-neutral-500">→</span>{" "}
                        {index}
                      </div>
                    ))
                  )}
                </div>
              </div>
              <p
                aria-live="polite"
                className="max-w-lg font-mono text-xs leading-6 text-neutral-300"
              >
                <span className="mr-2 rounded border border-neutral-500/50 px-2 py-1">
                  {step.line ? `L${step.line}` : "END"}
                </span>
                {step.message}
              </p>
            </div>
          </div>
        </section>

        <WorkspaceStats>
          <section>
            <h3 className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">
              Variables
            </h3>
            <dl className="space-y-3 font-mono text-sm">
              {Object.entries({
                target,
                i: step.index,
                n: step.index === null ? null : nums[step.index],
                diff: step.complement,
              }).map(([key, value]) => (
                <div key={key} className="flex justify-between gap-3">
                  <dt className="text-muted-foreground">{key}</dt>
                  <dd>{value ?? "—"}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section>
            <h3 className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">
              Operations
            </h3>
            <p className="flex justify-between border-b-2 border-stone-400 pb-2 text-sm">
              <span>Lookups</span>
              <span>{lookups}</span>
            </p>
            <p className="mt-3 flex justify-between border-b-2 border-neutral-400 pb-2 text-sm">
              <span>Stores</span>
              <span>{stores}</span>
            </p>
          </section>
          <section>
            <h3 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              Complexity
            </h3>
            <p className="font-mono text-3xl">O(n)</p>
            <p className="mt-2 text-xs text-muted-foreground">
              Average time · O(n) space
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
          {playing
            ? "Pause"
            : position === steps.length - 1
              ? "Replay"
              : "Play"}
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={position === steps.length - 1}
          onClick={() => onMove(position + 1)}
        >
          Next →
        </Button>
        <label className="flex min-w-40 flex-1 items-center gap-3 text-xs text-muted-foreground">
          Timeline
          <input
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
