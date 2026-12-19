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

function formatNumber(value: number) {
  return Number.isInteger(value)
    ? String(value)
    : Number(value.toPrecision(6)).toString();
}

export function EvaluateDivisionWorkspace({
  input,
  steps,
  position,
  playing,
  onMove,
  onPlay,
}: Props) {
  const step = steps[position];
  const atEnd = position === steps.length - 1;
  const variables = [
    ...new Set(step.edges.flatMap(({ from, to }) => [from, to])),
  ];
  const currentQuery = input.queries[step.queryIndex];

  return (
    <div className="overflow-hidden rounded-xl border bg-[#111111] shadow-2xl shadow-black/20">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b bg-white/[0.025] px-5 py-4 font-mono text-xs">
        <span className="text-neutral-300">◇ evaluate_division.py</span>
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
            height="h-[590px]"
          />
        </section>
        <section
          aria-label="Weighted graph and BFS queue"
          className="min-w-0 border-b xl:border-r xl:border-b-0"
        >
          <div
            className="h-[590px] overflow-auto p-5 sm:p-7"
            tabIndex={0}
            style={{
              backgroundImage: "radial-gradient(#303030 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          >
            <div className="rounded-xl border border-neutral-800 bg-black/40 p-4">
              <h3 className="mb-3 font-mono text-xs text-neutral-300">
                weighted adjacency list
              </h3>
              {variables.length === 0 ? (
                <p className="font-mono text-xs text-neutral-500">
                  Graph is empty
                </p>
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  {variables.map((variable) => (
                    <div
                      key={variable}
                      className={`rounded-lg border px-3 py-2 font-mono text-xs ${
                        variable === step.source
                          ? "border-sky-500/60 bg-sky-500/10"
                          : "border-neutral-800 bg-neutral-900/70"
                      }`}
                    >
                      <span className="text-sky-300">{variable}</span>
                      <span className="text-neutral-500"> → </span>
                      <span className="break-words text-neutral-300">
                        {step.edges
                          .filter((edge) => edge.from === variable)
                          .map(
                            (edge) =>
                              `${edge.to} (×${formatNumber(edge.weight)})`,
                          )
                          .join(", ")}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 rounded-xl border border-neutral-800 bg-black/40 p-4">
              <h3 className="mb-3 font-mono text-xs text-neutral-300">
                BFS queue <span className="text-neutral-500">front → back</span>
              </h3>
              {step.queue.length === 0 ? (
                <p className="font-mono text-xs text-neutral-500">empty</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {step.queue.map((item, index) => (
                    <span
                      key={`${item.node}-${index}`}
                      className="rounded-lg border border-violet-500/40 bg-violet-500/10 px-3 py-2 font-mono text-xs text-violet-200"
                    >
                      {item.node} · {formatNumber(item.weight)}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 rounded-xl border border-neutral-800 bg-black/40 p-4">
              <h3 className="mb-3 font-mono text-xs text-neutral-300">
                query results
              </h3>
              {input.queries.length === 0 ? (
                <p className="font-mono text-xs text-neutral-500">No queries</p>
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  {input.queries.map(([a, b], index) => (
                    <div
                      key={index}
                      className={`rounded border px-3 py-2 font-mono text-xs ${
                        index === step.queryIndex
                          ? "border-amber-500/50 bg-amber-500/10"
                          : "border-neutral-800 bg-neutral-900/70"
                      }`}
                    >
                      <span className="text-neutral-400">
                        {a} / {b}
                      </span>
                      <span className="ml-2 text-white">
                        ={" "}
                        {index < step.results.length
                          ? formatNumber(step.results[index])
                          : "?"}
                      </span>
                    </div>
                  ))}
                </div>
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
              BFS state
            </h3>
            <dl className="space-y-3 font-mono text-sm">
              <div>
                <dt className="text-muted-foreground">query</dt>
                <dd>{currentQuery ? currentQuery.join(" / ") : "—"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">source</dt>
                <dd>{step.source ?? "—"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">nei</dt>
                <dd>{step.neighbor ?? "—"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">weight</dt>
                <dd>
                  {step.weight === null ? "—" : formatNumber(step.weight)}
                </dd>
              </div>
            </dl>
          </section>
          <section>
            <h3 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              visited
            </h3>
            <p className="break-words font-mono text-sm">
              {step.visited.length ? step.visited.join(", ") : "empty"}
            </p>
          </section>
          <section>
            <h3 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              Progress
            </h3>
            <p className="text-sm">
              {step.results.length}/{input.queries.length} queries answered
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {atEnd
                ? `Result: [${step.results.map(formatNumber).join(", ")}]`
                : "BFS in progress"}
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
