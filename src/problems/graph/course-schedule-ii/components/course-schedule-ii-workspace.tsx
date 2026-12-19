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

export function CourseScheduleIIWorkspace({
  input,
  steps,
  position,
  playing,
  onMove,
  onPlay,
}: Props) {
  const step = steps[position];
  const atEnd = position === steps.length - 1;
  const safe = new Set(step.safe);
  const visiting = new Set(step.visiting);

  return (
    <div className="overflow-hidden rounded-xl border bg-[#111111] shadow-2xl shadow-black/20">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b bg-white/[0.025] px-5 py-4 font-mono text-xs">
        <span className="text-neutral-300">◇ course_schedule_ii.py</span>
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
          aria-label="Course prerequisites and DFS path"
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
              graph · course → prerequisites
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {step.graph.map((prerequisites, course) => {
                const isCurrent = step.current === course;
                const isNeighbor = step.neighbor === course;
                const isSafe = safe.has(course);
                const isVisiting = visiting.has(course);
                const color = isCurrent
                  ? "border-sky-400 bg-sky-500/15 text-sky-100"
                  : isNeighbor
                    ? "border-amber-400 bg-amber-500/15 text-amber-100"
                    : isSafe
                      ? "border-violet-400/60 bg-violet-500/10 text-violet-100"
                      : isVisiting
                        ? "border-rose-400/60 bg-rose-500/10 text-rose-100"
                        : "border-neutral-700 bg-neutral-900/70 text-neutral-200";

                return (
                  <div
                    key={course}
                    className={`rounded-xl border p-3 font-mono text-sm ${color}`}
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span>course {course}</span>
                      <span className="text-[10px] uppercase opacity-70">
                        {isSafe ? "safe" : isVisiting ? "visiting" : "unseen"}
                      </span>
                    </div>
                    <div className="flex min-h-9 flex-wrap items-center gap-2">
                      <span className="text-xs opacity-60">→</span>
                      {prerequisites.length ? (
                        prerequisites.map((prerequisite, index) => (
                          <span
                            key={`${prerequisite}-${index}`}
                            className={`rounded-md border px-2 py-1 text-xs ${
                              step.edge?.[0] === course &&
                              step.edge[1] === prerequisite
                                ? "border-amber-400 bg-amber-500/20 text-amber-100"
                                : "border-neutral-700 bg-black/30"
                            }`}
                          >
                            {prerequisite}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs opacity-50">none</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-lg border border-neutral-800 bg-black/30 p-4">
              <h3 className="mb-3 font-mono text-xs text-neutral-300">
                DFS call path
              </h3>
              <p className="min-h-6 font-mono text-sm text-rose-200">
                {step.stack.length ? step.stack.join(" → ") : "empty"}
              </p>
            </div>

            <div className="mt-4 rounded-lg border border-violet-500/30 bg-violet-500/[0.06] p-4">
              <h3 className="mb-3 font-mono text-xs text-violet-200">
                order · append after prerequisites
              </h3>
              <div className="flex min-h-9 flex-wrap items-center gap-2 font-mono text-sm">
                <span className="text-neutral-500">[</span>
                {step.order.map((course, index) => (
                  <span
                    key={`${course}-${index}`}
                    className="rounded border border-violet-500/40 bg-violet-500/15 px-2 py-1 text-violet-100"
                  >
                    {course}
                  </span>
                ))}
                <span className="text-neutral-500">]</span>
              </div>
              {step.result !== null && (
                <p className="mt-3 font-mono text-xs text-neutral-300">
                  Returned: [{step.result.join(", ")}]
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
              DFS state
            </h3>
            <dl className="space-y-3 font-mono text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">course i</dt>
                <dd>{step.current ?? "—"}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">prereq j</dt>
                <dd>{step.neighbor ?? "—"}</dd>
              </div>
              <div>
                <dt className="mb-2 text-muted-foreground">visiting</dt>
                <dd className="break-words">
                  {step.visiting.length
                    ? `{${step.visiting.join(", ")}}`
                    : "{}"}
                </dd>
              </div>
              <div>
                <dt className="mb-2 text-muted-foreground">safe</dt>
                <dd className="break-words">
                  {step.safe.length ? `{${step.safe.join(", ")}}` : "{}"}
                </dd>
              </div>
            </dl>
          </section>
          <section>
            <h3 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              Progress
            </h3>
            <p className="font-mono text-sm">
              {step.safe.length}/{input.numCourses} courses safe
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              {step.result === null
                ? "Checking prerequisites"
                : step.result.length
                  ? "Valid order found"
                  : "Cycle found: return []"}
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
