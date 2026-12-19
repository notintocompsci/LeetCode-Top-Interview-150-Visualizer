"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { buildSteps, parseInput, type Input } from "../steps";
import { NetworkDelayTimeWorkspace } from "./network-delay-time-workspace";

const example: Input = {
  times: [
    [2, 1, 1],
    [2, 3, 1],
    [3, 4, 1],
  ],
  n: 4,
  k: 2,
};

export function NetworkDelayTimePage() {
  const [input, setInput] = useState<Input>(example);
  const [timesText, setTimesText] = useState(JSON.stringify(example.times));
  const [nodesText, setNodesText] = useState(String(example.n));
  const [sourceText, setSourceText] = useState(String(example.k));
  const [error, setError] = useState("");
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const steps = useMemo(() => buildSteps(input), [input]);
  const atEnd = position === steps.length - 1;

  useEffect(() => {
    if (!playing || atEnd) return;

    const timer = setTimeout(() => {
      setPosition(position + 1);
      if (position + 1 === steps.length - 1) setPlaying(false);
    }, 550);

    return () => clearTimeout(timer);
  }, [playing, atEnd, position, steps.length]);

  function applyInput(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setInput(parseInput(timesText, nodesText, sourceText));
      setPosition(0);
      setPlaying(false);
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Invalid input.");
    }
  }

  function move(next: number) {
    setPlaying(false);
    setPosition(next);
  }

  return (
    <main className="mx-auto max-w-[1360px] space-y-10 px-5 py-10 sm:px-8">
      <header className="space-y-5">
        <Link
          href="/"
          className="block w-fit pb-2 text-sm text-muted-foreground hover:text-primary"
        >
          ← All problems
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-sm text-primary">
            743 / OTHER PATTERN · DIJKSTRA
          </span>
          <span className="rounded-full bg-neutral-500/15 px-3 py-1 text-xs text-neutral-300">
            Medium
          </span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Network Delay Time<span className="text-primary">.</span>
        </h1>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <section aria-labelledby="description" className="space-y-3">
          <h2 id="description" className="text-xl font-semibold">
            0. Problem description
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            A signal starts at node k in a directed network of n nodes. Each
            triple [u, v, w] gives the travel time w from u to v. Return the
            time when all nodes have received the signal, or -1 if one cannot be
            reached.
          </p>
          <p className="rounded-lg border bg-card p-3 font-mono text-xs sm:text-sm">
            times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2 → 2
          </p>
        </section>

        <section aria-labelledby="approach" className="space-y-3">
          <h2 id="approach" className="text-xl font-semibold">
            1. Approach
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Build directed adjacency lists, then start Dijkstra&apos;s algorithm
            with distance 0 at k. Pop the earliest arrival from the min heap.
            Skip stale entries and update a neighbor only when a shorter time is
            found. The largest final distance is the network delay.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="rounded-lg bg-neutral-500/15 px-3 py-2">
              Time <strong>O((V + E) log E)</strong>
            </span>
            <span className="rounded-lg bg-neutral-500/15 px-3 py-2">
              Extra space <strong>O(V + E)</strong>
            </span>
          </div>
        </section>
      </div>

      <section aria-labelledby="visualization" className="space-y-5">
        <h2 id="visualization" className="text-xl font-semibold">
          2. Visualization
        </h2>
        <form
          onSubmit={applyInput}
          className="grid gap-4 rounded-2xl border bg-card/90 p-5 sm:grid-cols-[minmax(0,1fr)_100px_100px_auto] sm:items-end sm:p-7"
        >
          <div className="min-w-0 space-y-2">
            <Label htmlFor="times">Times · JSON</Label>
            <textarea
              id="times"
              value={timesText}
              onChange={(event) => setTimesText(event.target.value)}
              rows={2}
              spellCheck={false}
              aria-describedby={error ? "input-error" : "input-help"}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="nodes">Nodes n</Label>
            <input
              id="nodes"
              type="number"
              min="1"
              max="8"
              value={nodesText}
              onChange={(event) => setNodesText(event.target.value)}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="source">Source k</Label>
            <input
              id="source"
              type="number"
              min="1"
              max="8"
              value={sourceText}
              onChange={(event) => setSourceText(event.target.value)}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <Button type="submit">Apply input</Button>
          <p
            id="input-help"
            className="text-xs text-muted-foreground sm:col-span-4"
          >
            Use 1–8 nodes and up to 20 edges. Each [u,v,w] is a directed edge
            with nonnegative travel time.
          </p>
          {error && (
            <p
              id="input-error"
              role="alert"
              className="text-sm text-destructive sm:col-span-4"
            >
              {error}
            </p>
          )}
        </form>

        <NetworkDelayTimeWorkspace
          input={input}
          steps={steps}
          position={position}
          playing={playing}
          onMove={move}
          onPlay={() => {
            if (atEnd) setPosition(0);
            setPlaying(!playing);
          }}
        />
        <p className="text-xs text-muted-foreground">
          Arrows show signal direction and edge labels show travel time. Blue
          marks the popped node, amber the edge under inspection, and violet a
          finite arrival time. Heap entries are shown in pop order.
        </p>
      </section>
    </main>
  );
}
