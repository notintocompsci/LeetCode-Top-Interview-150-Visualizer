"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { buildSteps, parseInput, type Input } from "../steps";
import { CombinationsWorkspace } from "./combinations-workspace";

const example: Input = { n: 4, k: 2 };

export function CombinationsPage() {
  const [input, setInput] = useState<Input>(example);
  const [nText, setNText] = useState(String(example.n));
  const [kText, setKText] = useState(String(example.k));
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
      setInput(parseInput(nText, kText));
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
            77 / BACKTRACKING
          </span>
          <span className="rounded-full bg-neutral-500/15 px-3 py-1 text-xs text-neutral-300">
            Medium
          </span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Combinations<span className="text-primary">.</span>
        </h1>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <section aria-labelledby="description" className="space-y-3">
          <h2 id="description" className="text-xl font-semibold">
            0. Problem description
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Given n and k, return every combination of k distinct numbers chosen
            from 1 through n. The order inside each combination is increasing.
          </p>
          <p className="rounded-lg border bg-card p-3 font-mono text-xs sm:text-sm">
            n = 4, k = 2 → [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]
          </p>
        </section>

        <section aria-labelledby="approach" className="space-y-3">
          <h2 id="approach" className="text-xl font-semibold">
            1. Approach
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Start with an empty combination. At each call, try every number from
            start through n, then recurse with that number added and a larger
            start. When the combination reaches length k, save it and return.
            Increasing start avoids duplicates.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="rounded-lg bg-neutral-500/15 px-3 py-2">
              Time <strong>O(k · 2ⁿ)</strong>
            </span>
            <span className="rounded-lg bg-neutral-500/15 px-3 py-2">
              Extra space <strong>O(k²)</strong>
            </span>
            <span className="rounded-lg bg-neutral-500/15 px-3 py-2">
              Output <strong>O(k · C(n,k))</strong>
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
          <div className="w-32 space-y-2">
            <Label htmlFor="n">Maximum n</Label>
            <input
              id="n"
              type="number"
              min="1"
              max="8"
              value={nText}
              onChange={(event) => setNText(event.target.value)}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div className="w-32 space-y-2">
            <Label htmlFor="k">Choose k</Label>
            <input
              id="k"
              type="number"
              min="1"
              max="8"
              value={kText}
              onChange={(event) => setKText(event.target.value)}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <Button type="submit">Apply input</Button>
          <p className="w-full text-xs text-muted-foreground">
            Use 1–8 for n and 1–n for k.
          </p>
          {error && (
            <p role="alert" className="w-full text-sm text-destructive">
              {error}
            </p>
          )}
        </form>

        <CombinationsWorkspace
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
          Violet numbers are in the current combination; amber is the next
          choice. The call path and saved combinations update with each step.
        </p>
      </section>
    </main>
  );
}
