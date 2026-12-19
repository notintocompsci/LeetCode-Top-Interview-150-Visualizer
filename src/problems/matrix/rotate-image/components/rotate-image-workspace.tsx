"use client";

import { Button } from "@/components/ui/button";
import { PythonCodePanel } from "@/components/code/python-code-panel";
import { WorkspaceStats } from "@/components/problems/workspace-stats";
import { cn } from "@/lib/utils";
import { pythonCode } from "../code";
import type { Cell, Step } from "../steps";

type Props = {
  steps: Step[];
  position: number;
  playing: boolean;
  onMove: (position: number) => void;
  onPlay: () => void;
};

function sameCell(a: Cell | null, row: number, col: number) {
  return a?.[0] === row && a[1] === col;
}

export function RotateImageWorkspace({
  steps,
  position,
  playing,
  onMove,
  onPlay,
}: Props) {
  const step = steps[position];
  const atEnd = position === steps.length - 1;
  const inCycle = (row: number, col: number) =>
    step.cycle.some(([r, c]) => r === row && c === col);
  const variables = {
    l: step.l,
    r: step.r,
    i: step.i,
    top: step.top,
    bottom: step.bottom,
    topLeft: step.topLeft,
  };

  return (
    <div className="overflow-hidden rounded-xl border bg-[#111111] shadow-2xl shadow-black/20">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b bg-white/[0.025] px-5 py-4 font-mono text-xs">
        <span className="text-neutral-300">▧ rotate_image.py</span>
        <span className="text-muted-foreground">
          step {String(position + 1).padStart(3, "0")}/
          {String(steps.length).padStart(3, "0")}
          <span className="ml-4 text-neutral-300">
            ● {atEnd ? "COMPLETE" : playing ? "RUNNING" : "PAUSED"}
          </span>
        </span>
      </header>

      <div className="grid xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_210px]">
        <section
          aria-label="Python solution"
          className="min-w-0 border-b xl:border-r xl:border-b-0"
        >
          <PythonCodePanel
            code={pythonCode}
            activeLine={step.line}
            height="h-[490px]"
          />
        </section>
        <section
          aria-label="Matrix visualization"
          className="min-w-0 border-b xl:border-r xl:border-b-0"
        >
          <div
            className="h-[490px] overflow-auto p-6 sm:p-8"
            tabIndex={0}
            style={{
              backgroundImage: "radial-gradient(#303030 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          >
            <h3 className="mb-6 font-mono text-sm">
              matrix{" "}
              <span className="text-xs text-muted-foreground">
                {step.matrix.length} × {step.matrix.length}
              </span>
            </h3>
            <div className="w-max space-y-2">
              <div className="flex gap-2 font-mono text-[10px]">
                <span className="w-20 shrink-0" aria-hidden="true" />
                <span className="w-6 shrink-0" aria-hidden="true" />
                {step.matrix.map((_, col) => (
                  <div
                    key={col}
                    className="flex w-12 shrink-0 flex-col items-center justify-end gap-1 sm:w-14"
                  >
                    <div className="flex min-h-9 flex-col items-center justify-end leading-4">
                      {step.l === col && (
                        <span className="font-semibold text-sky-300">l ↓</span>
                      )}
                      {step.r === col && (
                        <span className="font-semibold text-amber-300">
                          r ↓
                        </span>
                      )}
                    </div>
                    <span className="text-neutral-500">{col}</span>
                  </div>
                ))}
              </div>
              {step.matrix.map((values, row) => (
                <div key={row} className="flex items-center gap-2">
                  <div className="flex w-20 shrink-0 flex-col items-end font-mono text-[10px] font-semibold leading-4">
                    {step.top === row && (
                      <span className="text-violet-300">top →</span>
                    )}
                    {step.bottom === row && (
                      <span className="text-orange-300">bottom →</span>
                    )}
                  </div>
                  <span className="w-6 text-right font-mono text-[10px] text-neutral-500">
                    {row}
                  </span>
                  {values.map((value, col) => (
                    <div
                      key={col}
                      className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-md border-2 border-neutral-700 bg-neutral-900 font-mono text-sm transition-colors motion-reduce:transition-none sm:h-14 sm:w-14",
                        inCycle(row, col) &&
                          "border-neutral-500 bg-neutral-700/40",
                        sameCell(step.from, row, col) &&
                          "border-sky-400 bg-sky-500/20 text-sky-100",
                        sameCell(step.to, row, col) &&
                          "border-emerald-400 bg-emerald-500/20 text-emerald-100",
                      )}
                    >
                      {value}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-4 font-mono text-[11px] text-muted-foreground">
              <span>
                <span className="text-sky-300">l</span> /{" "}
                <span className="text-amber-300">r</span> columns
              </span>
              <span>
                <span className="text-violet-300">top</span> /{" "}
                <span className="text-orange-300">bottom</span> rows
              </span>
              <span>
                <span className="text-sky-300">●</span> source
              </span>
              <span>
                <span className="text-emerald-300">●</span> destination
              </span>
              <span>
                <span className="text-neutral-300">●</span> current cycle
              </span>
            </div>
            <p
              aria-live="polite"
              className="mt-8 max-w-lg font-mono text-xs leading-6 text-neutral-300"
            >
              <span className="mr-2 rounded border border-neutral-500/50 px-2 py-1">
                {step.line ? `L${step.line}` : "END"}
              </span>
              {step.message}
            </p>
          </div>
        </section>
        <WorkspaceStats>
          <section>
            <h3 className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">
              Variables
            </h3>
            <dl className="space-y-3 font-mono text-sm">
              {Object.entries(variables).map(([key, value]) => (
                <div key={key} className="flex justify-between gap-3">
                  <dt className="text-muted-foreground">{key}</dt>
                  <dd>{value ?? "—"}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section>
            <h3 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              Progress
            </h3>
            <p className="flex justify-between border-b-2 border-neutral-400 pb-2 text-sm">
              <span>Cell writes</span>
              <span>{step.moves}</span>
            </p>
          </section>
          <section>
            <h3 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              Complexity
            </h3>
            <p className="font-mono text-3xl">O(n²)</p>
            <p className="mt-2 text-xs text-muted-foreground">
              Time · O(1) extra space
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
