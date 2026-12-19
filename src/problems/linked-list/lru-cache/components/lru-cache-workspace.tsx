"use client";

import { Button } from "@/components/ui/button";
import { PythonCodePanel } from "@/components/code/python-code-panel";
import { WorkspaceStats } from "@/components/problems/workspace-stats";
import { cn } from "@/lib/utils";
import { pythonCode } from "../code";
import type { CacheEntry, Step } from "../steps";

type WorkspaceProps = {
  capacity: number;
  steps: Step[];
  position: number;
  playing: boolean;
  onMove: (position: number) => void;
  onPlay: () => void;
};

function Node({
  entry,
  focused,
  detached,
}: {
  entry: CacheEntry;
  focused: boolean;
  detached?: boolean;
}) {
  return (
    <div
      className={cn(
        "min-w-20 rounded-md border-2 bg-neutral-900 px-3 py-2 text-center font-mono text-sm",
        focused && "border-neutral-300 bg-neutral-700/60",
        detached && "border-dashed border-amber-400/70",
      )}
    >
      <div className="text-[10px] text-neutral-400">key</div>
      <div className="font-semibold">{entry.key}</div>
      <div className="my-1 border-t border-white/10" />
      <div className="text-[10px] text-neutral-400">value</div>
      <div>{entry.value}</div>
    </div>
  );
}

function ListView({ step }: { step: Step }) {
  const linkedKeys = new Set(step.order.map((entry) => entry.key));
  const detached = step.cache.filter((entry) => !linkedKeys.has(entry.key));

  return (
    <div className="space-y-7">
      <div>
        <h3 className="mb-3 font-mono text-sm">doubly linked list</h3>
        <p className="mb-5 text-xs text-muted-foreground">
          left / LRU → right / MRU
        </p>
        <div className="flex w-max items-center gap-2 pb-2">
          <span className="rounded-md border border-dashed px-3 py-3 font-mono text-xs text-muted-foreground">
            LEFT
          </span>
          <span aria-hidden="true" className="text-neutral-400">
            ⇄
          </span>
          {step.order.map((entry) => (
            <div key={entry.key} className="flex items-center gap-2">
              <Node entry={entry} focused={entry.key === step.focusKey} />
              <span aria-hidden="true" className="text-neutral-400">
                ⇄
              </span>
            </div>
          ))}
          <span className="rounded-md border border-dashed px-3 py-3 font-mono text-xs text-muted-foreground">
            RIGHT
          </span>
        </div>
        <div className="flex w-max justify-between font-mono text-[10px] text-neutral-500">
          <span>Least recently used</span>
          <span>Most recently used</span>
        </div>
      </div>
      {detached.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs text-amber-300">
            Detached from list · still in hash map
          </p>
          <div className="flex gap-2">
            {detached.map((entry) => (
              <Node
                key={entry.key}
                entry={entry}
                focused={entry.key === step.focusKey}
                detached
              />
            ))}
          </div>
        </div>
      )}
      <div>
        <h3 className="mb-3 font-mono text-sm">
          cache{" "}
          <span className="text-xs text-muted-foreground">
            hash map · key → node
          </span>
        </h3>
        <div className="flex min-h-14 flex-wrap gap-2">
          {step.cache.length === 0 ? (
            <span className="rounded-md border border-dashed px-5 py-4 font-mono text-xs text-muted-foreground">
              {"{}"} Empty map
            </span>
          ) : (
            step.cache.map((entry) => (
              <span
                key={entry.key}
                className={cn(
                  "rounded-md border bg-neutral-900 px-3 py-2 font-mono text-xs",
                  entry.key === step.focusKey &&
                    "border-neutral-300 bg-neutral-700/60",
                  entry.key === step.evictedKey && "border-amber-400/70",
                )}
              >
                {entry.key} → Node({entry.key}, {entry.value})
              </span>
            ))
          )}
        </div>
      </div>
      <p
        aria-live="polite"
        className="max-w-xl font-mono text-xs leading-6 text-neutral-300"
      >
        <span className="mr-2 rounded border border-neutral-500/50 px-2 py-1">
          L{step.line}
        </span>
        {step.message}
      </p>
    </div>
  );
}

export function LruCacheWorkspace({
  capacity,
  steps,
  position,
  playing,
  onMove,
  onPlay,
}: WorkspaceProps) {
  const step = steps[position];
  const completedGets = steps
    .slice(0, position + 1)
    .filter((item) => item.operation.startsWith("get") && item.result !== null);
  const atEnd = position === steps.length - 1;

  return (
    <div className="overflow-hidden rounded-xl border bg-[#111111] shadow-2xl shadow-black/20">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b bg-white/[0.025] px-5 py-4 font-mono text-xs">
        <span className="text-neutral-300">▧ lru_cache.py</span>
        <span className="text-muted-foreground">
          step {String(position + 1).padStart(3, "0")}/
          {String(steps.length).padStart(3, "0")}
          <span className="ml-4 text-neutral-300">
            ● {atEnd ? "COMPLETE" : playing ? "RUNNING" : "PAUSED"}
          </span>
        </span>
      </header>

      <div className="grid xl:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_210px]">
        <section
          aria-label="Python solution"
          className="min-w-0 border-b xl:border-r xl:border-b-0"
        >
          <PythonCodePanel
            code={pythonCode}
            activeLine={step.line}
            height="h-[470px]"
          />
        </section>
        <section
          aria-label="2D LRU cache visualization"
          className="min-w-0 border-b xl:border-r xl:border-b-0"
        >
          <div
            className="h-[470px] overflow-auto p-7 sm:p-9"
            tabIndex={0}
            style={{
              backgroundImage: "radial-gradient(#303030 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          >
            <ListView step={step} />
          </div>
        </section>
        <WorkspaceStats>
          <section>
            <h3 className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">
              Variables
            </h3>
            <dl className="space-y-3 font-mono text-sm">
              {Object.entries({
                capacity,
                size: step.cache.length,
                key: step.focusKey,
              }).map(([key, value]) => (
                <div key={key} className="flex justify-between gap-3">
                  <dt className="text-muted-foreground">{key}</dt>
                  <dd>{value ?? "—"}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">operation</dt>
                <dd>{step.operation}</dd>
              </div>
            </dl>
          </section>
          <section>
            <h3 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              Get results
            </h3>
            {completedGets.length === 0 ? (
              <p className="text-sm text-muted-foreground">No get yet</p>
            ) : (
              <div className="space-y-2 font-mono text-xs">
                {completedGets.map((item) => (
                  <p
                    key={item.operationIndex}
                    className="flex justify-between gap-2"
                  >
                    <span>{item.operation}</span>
                    <span>→ {item.result}</span>
                  </p>
                ))}
              </div>
            )}
          </section>
          <section>
            <h3 className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              Complexity
            </h3>
            <p className="font-mono text-3xl">O(1)</p>
            <p className="mt-2 text-xs text-muted-foreground">
              Average get / put
            </p>
            <p className="text-xs text-muted-foreground">O(capacity) space</p>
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
