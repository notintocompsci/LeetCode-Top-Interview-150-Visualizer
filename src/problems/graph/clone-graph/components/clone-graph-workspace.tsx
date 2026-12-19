"use client";

import { Button } from "@/components/ui/button";
import { PythonCodePanel } from "@/components/code/python-code-panel";
import { WorkspaceStats } from "@/components/problems/workspace-stats";
import { pythonCode } from "../code";
import type { Graph, Step } from "../steps";

type Props = {
  graph: Graph;
  steps: Step[];
  position: number;
  playing: boolean;
  onMove: (position: number) => void;
  onPlay: () => void;
};

function GraphDrawing({
  graph,
  visible,
  links,
  current,
  neighbor,
}: {
  graph: Graph;
  visible: number[];
  links: [number, number][];
  current: number | null;
  neighbor: number | null;
}) {
  const count = graph.length;
  const points = Array.from({ length: count }, (_, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / Math.max(count, 1);
    return {
      x: 150 + (count === 1 ? 0 : 105 * Math.cos(angle)),
      y: 145 + (count === 1 ? 0 : 105 * Math.sin(angle)),
    };
  });
  const edges: [number, number][] = [];
  for (let i = 0; i < count; i++)
    for (const n of graph[i]) if (i + 1 < n) edges.push([i + 1, n]);
  const shown = new Set(visible);
  const linked = new Set(
    links.map(([a, b]) => `${Math.min(a, b)}-${Math.max(a, b)}`),
  );
  return (
    <svg
      viewBox="0 0 300 290"
      className="mx-auto w-full max-w-[300px]"
      role="img"
      aria-label={`${visible.length} visible nodes and ${linked.size} visible edges`}
    >
      {edges.map(([a, b]) => {
        const active =
          current !== null &&
          neighbor !== null &&
          Math.min(current, neighbor) === a &&
          Math.max(current, neighbor) === b;
        const exists = linked.has(`${a}-${b}`);
        return (
          shown.has(a) &&
          shown.has(b) && (
            <line
              key={`${a}-${b}`}
              x1={points[a - 1].x}
              y1={points[a - 1].y}
              x2={points[b - 1].x}
              y2={points[b - 1].y}
              stroke={active ? "#fbbf24" : exists ? "#a78bfa" : "#525252"}
              strokeWidth={active ? 3 : 2}
              strokeDasharray={exists ? undefined : "5 5"}
            />
          )
        );
      })}
      {points.map(
        (point, i) =>
          shown.has(i + 1) && (
            <g key={i + 1}>
              <circle
                cx={point.x}
                cy={point.y}
                r="21"
                fill={
                  current === i + 1
                    ? "#0c4a6e"
                    : neighbor === i + 1
                      ? "#78350f"
                      : "#262626"
                }
                stroke={
                  current === i + 1
                    ? "#38bdf8"
                    : neighbor === i + 1
                      ? "#fbbf24"
                      : "#a78bfa"
                }
                strokeWidth="2"
              />
              <text
                x={point.x}
                y={point.y + 5}
                textAnchor="middle"
                fill="white"
                fontSize="14"
                fontFamily="monospace"
              >
                {i + 1}
              </text>
            </g>
          ),
      )}
      {count === 0 && (
        <text x="150" y="145" textAnchor="middle" fill="#a3a3a3" fontSize="13">
          None
        </text>
      )}
      {count > 0 && visible.length === 0 && (
        <text x="150" y="145" textAnchor="middle" fill="#737373" fontSize="13">
          Waiting for first copy
        </text>
      )}
    </svg>
  );
}

export function CloneGraphWorkspace({
  graph,
  steps,
  position,
  playing,
  onMove,
  onPlay,
}: Props) {
  const step = steps[position];
  const atEnd = position === steps.length - 1;
  const originals = graph.map((_, i) => i + 1);
  return (
    <div className="overflow-hidden rounded-xl border bg-[#111111] shadow-2xl shadow-black/20">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b bg-white/[0.025] px-5 py-4 font-mono text-xs">
        <span className="text-neutral-300">◇ clone_graph.py</span>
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
          aria-label="Original and cloned graph"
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
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-neutral-800 bg-black/30 p-3">
                <h3 className="font-mono text-xs text-neutral-300">original</h3>
                <GraphDrawing
                  graph={graph}
                  visible={originals}
                  links={graph.flatMap((row, i) =>
                    row.map((n) => [i + 1, n] as [number, number]),
                  )}
                  current={step.current}
                  neighbor={step.neighbor}
                />
              </div>
              <div className="rounded-xl border border-violet-500/30 bg-violet-500/[0.04] p-3">
                <h3 className="font-mono text-xs text-violet-200">clone</h3>
                <GraphDrawing
                  graph={graph}
                  visible={step.clones}
                  links={step.links}
                  current={step.current}
                  neighbor={step.neighbor}
                />
              </div>
            </div>
            <div className="mt-5 rounded-lg border border-neutral-800 bg-black/30 p-4">
              <h4 className="mb-3 font-mono text-xs text-neutral-300">
                copy.neighbors{" "}
                <span className="text-neutral-500">in append order</span>
              </h4>
              {step.clones.length === 0 ? (
                <p className="font-mono text-xs text-neutral-500">
                  No copies yet
                </p>
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  {step.clones.map((node) => (
                    <div
                      key={node}
                      className="rounded border border-neutral-800 bg-neutral-900/70 px-3 py-2 font-mono text-xs"
                    >
                      <span className="text-violet-300">{node}</span> → [
                      {step.links
                        .filter(([a]) => a === node)
                        .map(([, b]) => b)
                        .join(", ")}
                      ]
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
              DFS state
            </h3>
            <dl className="space-y-3 font-mono text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">node</dt>
                <dd>{step.current ?? "—"}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">nei</dt>
                <dd>{step.neighbor ?? "—"}</dd>
              </div>
              <div>
                <dt className="mb-2 text-muted-foreground">call stack</dt>
                <dd className="break-words">
                  {step.stack.length ? step.stack.join(" → ") : "empty"}
                </dd>
              </div>
            </dl>
          </section>
          <section>
            <h3 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              nodes map
            </h3>
            <div className="space-y-2 font-mono text-xs">
              {step.clones.length ? (
                step.clones.map((n) => (
                  <p key={n}>
                    {n} → copy {n}
                  </p>
                ))
              ) : (
                <p className="text-muted-foreground">empty</p>
              )}
            </div>
          </section>
          <section>
            <h3 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              Progress
            </h3>
            <p className="text-sm">
              {step.clones.length}/{graph.length} nodes copied
            </p>
            <p className="mt-1 text-sm">{step.links.length} neighbor links</p>
            <p className="mt-3 text-xs text-muted-foreground">
              {step.phase === "complete"
                ? graph.length
                  ? "Result: a separate graph rooted at copy 1."
                  : "Result: None."
                : "DFS in progress"}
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
            onChange={(e) => onMove(Number(e.target.value))}
          />
        </label>
      </footer>
    </div>
  );
}
