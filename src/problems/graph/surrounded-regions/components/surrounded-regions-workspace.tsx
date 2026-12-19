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

function sameCell(cell: Cell | null, row: number, col: number) {
  return cell?.[0] === row && cell[1] === col;
}

export function SurroundedRegionsWorkspace({
  steps,
  position,
  playing,
  onMove,
  onPlay,
}: Props) {
  const step = steps[position];
  const atEnd = position === steps.length - 1;

  return (
    <div className="overflow-hidden rounded-xl border bg-[#111111] shadow-2xl shadow-black/20">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b bg-white/[0.025] px-5 py-4 font-mono text-xs">
        <span className="text-neutral-300">▧ surrounded_regions.py</span>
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
            height="h-[540px]"
          />
        </section>
        <section
          aria-label="Board and queue visualization"
          className="min-w-0 border-b xl:border-r xl:border-b-0"
        >
          <div
            className="h-[540px] overflow-auto p-6 sm:p-8"
            tabIndex={0}
            style={{
              backgroundImage: "radial-gradient(#303030 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono text-sm">
                board{" "}
                <span className="text-xs text-muted-foreground">
                  {step.board.length} × {step.board[0].length}
                </span>
              </h3>
              <span className="rounded border border-neutral-600 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-neutral-300">
                {step.phase}
              </span>
            </div>
            <div className="w-max space-y-2">
              <div className="flex gap-2 font-mono text-[10px] text-neutral-500">
                <span className="w-6" />
                {step.board[0].map((_, col) => (
                  <span key={col} className="w-12 text-center sm:w-14">
                    {col}
                  </span>
                ))}
              </div>
              {step.board.map((values, row) => (
                <div key={row} className="flex items-center gap-2">
                  <span className="w-6 text-right font-mono text-[10px] text-neutral-500">
                    {row}
                  </span>
                  {values.map((value, col) => (
                    <div
                      key={col}
                      title={`row ${row}, column ${col}: ${value}`}
                      className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-md border-2 font-mono text-sm transition-colors motion-reduce:transition-none sm:h-14 sm:w-14",
                        value === "X" &&
                          "border-neutral-700 bg-neutral-900 text-neutral-400",
                        value === "O" &&
                          "border-emerald-700 bg-emerald-500/20 text-emerald-100",
                        value === "T" &&
                          "border-violet-500 bg-violet-500/20 text-violet-100",
                        sameCell(step.neighbor, row, col) &&
                          "border-amber-400 bg-amber-500/20 text-amber-100",
                        sameCell(step.current, row, col) &&
                          "border-sky-400 bg-sky-500/20 text-sky-100",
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
                <span className="text-emerald-300">●</span> O
              </span>
              <span>
                <span className="text-violet-300">●</span> safe T
              </span>
              <span>
                <span className="text-sky-300">●</span> current
              </span>
              <span>
                <span className="text-amber-300">●</span> neighbor
              </span>
            </div>
            <div className="mt-7 space-y-4 border-t border-neutral-800 pt-5">
              <div>
                <h4 className="mb-2 font-mono text-xs text-neutral-300">
                  q{" "}
                  <span className="text-neutral-500">
                    front → back · {step.queue.length}
                  </span>
                </h4>
                <div className="flex max-h-20 flex-wrap gap-2 overflow-auto">
                  {step.queue.length === 0 ? (
                    <span className="font-mono text-xs text-neutral-500">
                      empty
                    </span>
                  ) : (
                    step.queue.map((cell, index) => (
                      <span
                        key={`${cell.join(",")}-${index}`}
                        className="rounded border border-sky-500/40 bg-sky-500/10 px-2 py-1 font-mono text-xs text-sky-200"
                      >
                        ({cell.join(", ")})
                      </span>
                    ))
                  )}
                </div>
              </div>
              <div>
                <h4 className="mb-2 font-mono text-xs text-neutral-300">
                  visited{" "}
                  <span className="text-neutral-500">
                    {step.visited.length} border seeds
                  </span>
                </h4>
                <div className="flex max-h-20 flex-wrap gap-2 overflow-auto">
                  {step.visited.length === 0 ? (
                    <span className="font-mono text-xs text-neutral-500">
                      empty
                    </span>
                  ) : (
                    step.visited.map((cell) => (
                      <span
                        key={cell.join(",")}
                        className="rounded border border-violet-500/40 bg-violet-500/10 px-2 py-1 font-mono text-xs text-violet-200"
                      >
                        ({cell.join(", ")})
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>
            <p
              aria-live="polite"
              className="mt-7 max-w-lg font-mono text-xs leading-6 text-neutral-300"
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
              {Object.entries({
                i: step.current?.[0],
                j: step.current?.[1],
                r: step.neighbor?.[0],
                c: step.neighbor?.[1],
              }).map(([key, value]) => (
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
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt>BFS dequeues</dt>
                <dd>{step.processed}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Captured O</dt>
                <dd>{step.captured}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Restored T</dt>
                <dd>{step.restored}</dd>
              </div>
            </dl>
          </section>
          <section>
            <h3 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              Complexity
            </h3>
            <p className="font-mono text-3xl">O(mn)</p>
            <p className="mt-2 text-xs text-muted-foreground">
              Time · O(mn) extra space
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
