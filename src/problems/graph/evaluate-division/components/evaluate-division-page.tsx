"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { buildSteps, parseInput, type Input } from "../steps";
import { EvaluateDivisionWorkspace } from "./evaluate-division-workspace";

const example: Input = {
  equations: [
    ["a", "b"],
    ["b", "c"],
  ],
  values: [2, 3],
  queries: [
    ["a", "c"],
    ["b", "a"],
    ["a", "e"],
    ["a", "a"],
    ["x", "x"],
  ],
};

export function EvaluateDivisionPage() {
  const [input, setInput] = useState<Input>(example);
  const [equationsText, setEquationsText] = useState(
    JSON.stringify(example.equations),
  );
  const [valuesText, setValuesText] = useState(JSON.stringify(example.values));
  const [queriesText, setQueriesText] = useState(
    JSON.stringify(example.queries),
  );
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
      setInput(parseInput(equationsText, valuesText, queriesText));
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
            399 / GRAPH · BFS
          </span>
          <span className="rounded-full bg-neutral-500/15 px-3 py-1 text-xs text-neutral-300">
            Medium
          </span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Evaluate Division<span className="text-primary">.</span>
        </h1>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <section aria-labelledby="description" className="space-y-3">
          <h2 id="description" className="text-xl font-semibold">
            0. Problem description
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Each equation gives the ratio between two variables. Answer each
            query by finding the implied ratio, or return -1.0 if it cannot be
            determined.
          </p>
          <p className="rounded-lg border bg-card p-3 font-mono text-xs sm:text-sm">
            a / b = 2, b / c = 3 → a / c = 6
          </p>
          <p className="text-xs text-muted-foreground">
            A variable absent from every equation is unknown, even when queried
            against itself.
          </p>
        </section>
        <section aria-labelledby="approach" className="space-y-3">
          <h2 id="approach" className="text-xl font-semibold">
            1. Approach
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Make a weighted edge in both directions for every equation, using
            the reciprocal for the reverse edge. For each query, BFS from its
            source, multiplying edge weights along the path. Mark nodes visited
            when enqueued.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="rounded-lg bg-neutral-500/15 px-3 py-2">
              Time <strong>O(E + Q(V + E))</strong>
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
          className="grid gap-4 rounded-2xl border bg-card/90 p-5 sm:grid-cols-3 sm:p-7"
        >
          <div className="space-y-2">
            <Label htmlFor="equations">Equations · JSON</Label>
            <textarea
              id="equations"
              value={equationsText}
              onChange={(event) => setEquationsText(event.target.value)}
              rows={3}
              spellCheck={false}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="values">Values · JSON</Label>
            <textarea
              id="values"
              value={valuesText}
              onChange={(event) => setValuesText(event.target.value)}
              rows={3}
              spellCheck={false}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="queries">Queries · JSON</Label>
            <textarea
              id="queries"
              value={queriesText}
              onChange={(event) => setQueriesText(event.target.value)}
              rows={3}
              spellCheck={false}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <p className="text-xs text-muted-foreground sm:col-span-2">
            Use up to 8 equations and 8 queries. Each value must be positive.
          </p>
          <Button type="submit" className="sm:justify-self-end">
            Apply input
          </Button>
          {error && (
            <p role="alert" className="text-sm text-destructive sm:col-span-3">
              {error}
            </p>
          )}
        </form>
        <EvaluateDivisionWorkspace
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
      </section>
    </main>
  );
}
