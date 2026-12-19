"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { buildSteps, parseGraph, type Graph } from "../steps";
import { CloneGraphWorkspace } from "./clone-graph-workspace";

const example: Graph = [
  [2, 4],
  [1, 3],
  [2, 4],
  [1, 3],
];
export function CloneGraphPage() {
  const [graph, setGraph] = useState<Graph>(example);
  const [input, setInput] = useState(JSON.stringify(example));
  const [error, setError] = useState("");
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const steps = useMemo(() => buildSteps(graph), [graph]);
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
      setGraph(parseGraph(input));
      setPosition(0);
      setPlaying(false);
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Invalid graph.");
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
            133 / GRAPH · DFS
          </span>
          <span className="rounded-full bg-neutral-500/15 px-3 py-1 text-xs text-neutral-300">
            Medium
          </span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Clone Graph<span className="text-primary">.</span>
        </h1>
      </header>
      <div className="grid gap-8 md:grid-cols-2">
        <section aria-labelledby="description" className="space-y-3">
          <h2 id="description" className="text-xl font-semibold">
            0. Problem description
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Given a node in a connected, undirected graph, return a deep copy of
            the graph. Every copied node and neighbor reference must be separate
            from the original.
          </p>
          <p className="rounded-lg border bg-card p-3 font-mono text-xs sm:text-sm break-all">
            {JSON.stringify(example)} → {JSON.stringify(example)}
          </p>
          <p className="text-xs text-muted-foreground">
            The output has the same adjacency list, but all nodes are new
            objects. An empty list represents a null input.
          </p>
        </section>
        <section aria-labelledby="approach" className="space-y-3">
          <h2 id="approach" className="text-xl font-semibold">
            1. Approach
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Use DFS and a map from each original node to its copy. Store the
            copy before visiting neighbors so a cycle can reuse it. Append each
            returned neighbor copy in the original order.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="rounded-lg bg-neutral-500/15 px-3 py-2">
              Time <strong>O(V + E)</strong>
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
          className="flex flex-wrap items-end gap-4 rounded-2xl border bg-card/90 p-5 sm:p-7"
        >
          <div className="min-w-64 flex-1 space-y-2">
            <Label htmlFor="graph">Adjacency list · JSON</Label>
            <textarea
              id="graph"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={2}
              spellCheck={false}
              aria-describedby={error ? "graph-error" : "graph-help"}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <p id="graph-help" className="text-xs text-muted-foreground">
              Node values are 1 through n; each row lists that node&apos;s
              neighbors. Use up to 8 connected nodes.
            </p>
          </div>
          <Button type="submit">Apply graph</Button>
          {error && (
            <p
              id="graph-error"
              role="alert"
              className="w-full text-sm text-destructive"
            >
              {error}
            </p>
          )}
        </form>
        <CloneGraphWorkspace
          graph={graph}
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
          Blue marks the current DFS node; amber marks its neighbor. A dashed
          clone edge appears when both copies exist, then turns violet when
          their neighbor link is appended.
        </p>
      </section>
    </main>
  );
}
