"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  buildSteps,
  defaultOperations,
  formatOperation,
  parseOperations,
  type Operation,
} from "../steps";
import { LruCacheWorkspace } from "./lru-cache-workspace";

const defaultInput = defaultOperations.map(formatOperation).join("\n");

export function LruCachePage() {
  const [capacity, setCapacity] = useState(2);
  const [operations, setOperations] = useState<Operation[]>(defaultOperations);
  const [capacityInput, setCapacityInput] = useState("2");
  const [operationsInput, setOperationsInput] = useState(defaultInput);
  const [error, setError] = useState("");
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const steps = useMemo(
    () => buildSteps(capacity, operations),
    [capacity, operations],
  );
  const atEnd = position === steps.length - 1;

  useEffect(() => {
    if (!playing || atEnd) return;
    const timer = setTimeout(() => {
      setPosition(position + 1);
      if (position + 1 === steps.length - 1) setPlaying(false);
    }, 1100);
    return () => clearTimeout(timer);
  }, [playing, atEnd, position, steps.length]);

  function applyInputs(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextCapacity = Number(capacityInput);
    if (
      !/^\d+$/.test(capacityInput.trim()) ||
      !Number.isSafeInteger(nextCapacity) ||
      nextCapacity < 1 ||
      nextCapacity > 10
    ) {
      setError("Capacity must be an integer from 1 to 10.");
      return;
    }

    try {
      const nextOperations = parseOperations(operationsInput);
      setPlaying(false);
      setPosition(0);
      setCapacity(nextCapacity);
      setOperations(nextOperations);
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Invalid operations.");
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
            146 / LINKED LIST
          </span>
          <span className="rounded-full bg-neutral-500/15 px-3 py-1 text-xs text-neutral-300">
            Medium
          </span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          LRU Cache<span className="text-primary">.</span>
        </h1>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <section aria-labelledby="description" className="space-y-3">
          <h2 id="description" className="text-xl font-semibold">
            0. Problem description
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Design a cache with a fixed capacity.{" "}
            <code className="font-mono">get(key)</code> returns the value or −1
            when missing. <code className="font-mono">put(key, value)</code>{" "}
            inserts or updates a value. When full, remove the least recently
            used key.
          </p>
          <p className="rounded-lg border bg-card p-3 font-mono text-sm">
            capacity = 2 · put(1,1) · put(2,2) · get(1) → 1 · put(3,3) evicts 2
          </p>
        </section>
        <section aria-labelledby="approach" className="space-y-3">
          <h2 id="approach" className="text-xl font-semibold">
            1. Approach
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            A hash map finds nodes by key. A doubly linked list keeps usage
            order from LRU to MRU. Every successful get moves its node to the
            right end. Each put inserts at that end and evicts from the left
            when capacity is exceeded.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="rounded-lg bg-neutral-500/15 px-3 py-2">
              Get / put <strong>O(1)</strong> average
            </span>
            <span className="rounded-lg bg-neutral-500/15 px-3 py-2">
              Space <strong>O(capacity)</strong>
            </span>
          </div>
        </section>
      </div>

      <section aria-labelledby="visualization" className="space-y-5">
        <h2 id="visualization" className="text-xl font-semibold">
          2. Visualization
        </h2>
        <form
          onSubmit={applyInputs}
          className="grid gap-4 rounded-2xl border bg-card/90 p-5 sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:items-end sm:p-7"
        >
          <div className="space-y-2">
            <Label htmlFor="capacity">Capacity</Label>
            <Input
              id="capacity"
              inputMode="numeric"
              value={capacityInput}
              onChange={(event) => setCapacityInput(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="operations">Operations · one per line</Label>
            <textarea
              id="operations"
              value={operationsInput}
              onChange={(event) => setOperationsInput(event.target.value)}
              rows={5}
              spellCheck={false}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-describedby={error ? "input-error" : "operations-help"}
            />
            <p id="operations-help" className="text-xs text-muted-foreground">
              Example: put(1, 1) or get(1). Up to 30 operations.
            </p>
          </div>
          <Button type="submit">Apply inputs</Button>
          {error && (
            <p
              id="input-error"
              role="alert"
              className="text-sm text-destructive sm:col-span-3"
            >
              {error}
            </p>
          )}
        </form>

        <LruCacheWorkspace
          capacity={capacity}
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
          The list runs from least to most recently used. Playback follows your
          Python solution; the browser simulates each operation.
        </p>
      </section>
    </main>
  );
}
