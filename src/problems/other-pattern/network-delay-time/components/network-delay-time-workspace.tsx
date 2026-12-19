"use client";

import { Button } from "@/components/ui/button";
import { PythonCodePanel } from "@/components/code/python-code-panel";
import { WorkspaceStats } from "@/components/problems/workspace-stats";
import { pythonCode } from "../code";
import type { Input, Step } from "../steps";
import { NetworkGraph } from "./network-graph";

type Props = {
  input: Input;
  steps: Step[];
  position: number;
  playing: boolean;
  onMove: (position: number) => void;
  onPlay: () => void;
};

function displayDistance(value: number) {
  return value === Infinity ? "∞" : String(value);
}

export function NetworkDelayTimeWorkspace({
  input,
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
        <span className="text-neutral-300">◇ network_delay_time.py</span>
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
          aria-label="Weighted network, distances, and heap"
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
            <div className="mb-5 rounded-xl border border-neutral-800 bg-black/30 p-2 sm:p-4">
              <h3 className="px-2 pt-2 font-mono text-xs text-neutral-300">
                network · arrows show direction, labels show travel time
              </h3>
              <NetworkGraph step={step} source={input.k} />
            </div>

            <h3 className="mb-3 font-mono text-xs text-neutral-300">
              directed graph · node → (neighbor, time)
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {step.graph.map((edges, index) => {
                const node = index + 1;
                const active = step.currentNode === node;

                return (
                  <div
                    key={node}
                    className={`rounded-xl border p-3 font-mono text-sm ${
                      active
                        ? "border-sky-400 bg-sky-500/15 text-sky-100"
                        : "border-neutral-700 bg-neutral-900/70 text-neutral-200"
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span>node {node}</span>
                      {node === input.k && (
                        <span className="text-[10px] uppercase opacity-70">
                          source
                        </span>
                      )}
                    </div>
                    <div className="flex min-h-9 flex-wrap items-center gap-2">
                      <span className="text-xs opacity-60">→</span>
                      {edges.length ? (
                        edges.map(([neighbor, time], edgeIndex) => {
                          const highlighted =
                            step.activeEdge?.[0] === node &&
                            step.activeEdge[1] === neighbor &&
                            step.activeEdge[2] === time;

                          return (
                            <span
                              key={`${neighbor}-${time}-${edgeIndex}`}
                              className={`rounded-md border px-2 py-1 text-xs ${
                                highlighted
                                  ? "border-amber-400 bg-amber-500/20 text-amber-100"
                                  : "border-neutral-700 bg-black/30"
                              }`}
                            >
                              {neighbor} · {time}
                            </span>
                          );
                        })
                      ) : (
                        <span className="text-xs opacity-50">none</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-lg border border-violet-500/30 bg-violet-500/[0.06] p-4">
              <h3 className="mb-3 font-mono text-xs text-violet-200">
                distances · earliest known arrival
              </h3>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                {step.distances.map((distance, index) => (
                  <div
                    key={index}
                    className={`rounded border px-2 py-2 text-center font-mono text-xs ${
                      step.neighbor === index + 1
                        ? "border-amber-400 bg-amber-500/15"
                        : "border-violet-500/30 bg-black/30"
                    }`}
                  >
                    <span className="block text-neutral-500">{index + 1}</span>
                    <span
                      className={
                        distance === Infinity
                          ? "text-neutral-500"
                          : "text-violet-200"
                      }
                    >
                      {displayDistance(distance)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-lg border border-neutral-800 bg-black/30 p-4">
              <h3 className="mb-3 font-mono text-xs text-neutral-300">
                min heap · next pop first
              </h3>
              <div className="flex min-h-7 flex-wrap gap-2 font-mono text-xs">
                {step.heap.length ? (
                  step.heap.map(([time, node], index) => (
                    <span
                      key={`${time}-${node}-${index}`}
                      className="rounded border border-neutral-700 bg-neutral-900 px-2 py-1"
                    >
                      ({time}, {node})
                    </span>
                  ))
                ) : (
                  <span className="text-neutral-500">empty</span>
                )}
              </div>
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
              Dijkstra state
            </h3>
            <dl className="space-y-3 font-mono text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">node n1</dt>
                <dd>{step.currentNode ?? "—"}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">time t1</dt>
                <dd>{step.currentTime ?? "—"}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">next n2</dt>
                <dd>{step.neighbor ?? "—"}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">weight t2</dt>
                <dd>{step.weight ?? "—"}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">candidate</dt>
                <dd>{step.candidate ?? "—"}</dd>
              </div>
            </dl>
          </section>
          <section>
            <h3 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              Result
            </h3>
            <p className="font-mono text-sm">
              max distance:{" "}
              {step.maximum === null ? "—" : displayDistance(step.maximum)}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              {step.result === null
                ? "Checking network"
                : `Return ${step.result}`}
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
