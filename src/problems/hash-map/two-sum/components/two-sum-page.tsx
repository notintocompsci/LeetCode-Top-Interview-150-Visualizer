"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buildSteps } from "../steps";
import { TwoSumWorkspace } from "./two-sum-workspace";

export function TwoSumPage() {
  const [nums, setNums] = useState([2, 7, 11, 15]);
  const [target, setTarget] = useState(9);
  const [arrayInput, setArrayInput] = useState("2, 7, 11, 15");
  const [targetInput, setTargetInput] = useState("9");
  const [error, setError] = useState("");
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const steps = useMemo(() => buildSteps(nums, target), [nums, target]);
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
    const parts = arrayInput
      .trim()
      .replace(/^\[/, "")
      .replace(/\]$/, "")
      .split(",");
    const values = parts.map((part) => Number(part.trim()));
    const nextTarget = Number(targetInput);
    const validInteger = (value: number) =>
      Number.isSafeInteger(value) && Math.abs(value) <= 1e9;

    if (
      parts.some((part) => !/^-?\d+$/.test(part.trim())) ||
      values.length < 2 ||
      values.length > 50 ||
      values.some((value) => !validInteger(value)) ||
      !/^-?\d+$/.test(targetInput.trim()) ||
      !validInteger(nextTarget)
    ) {
      setError(
        "Enter 2–50 comma-separated integers and an integer target, each between −1 billion and 1 billion.",
      );
      return;
    }

    setPlaying(false);
    setPosition(0);
    setNums(values);
    setTarget(nextTarget);
    setError("");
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
          <span className="font-mono text-sm text-primary">01 / HASH MAP</span>
          <span className="rounded-full bg-neutral-500/15 px-3 py-1 text-xs text-neutral-300">
            Easy
          </span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Two Sum<span className="text-primary">.</span>
        </h1>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <section aria-labelledby="description" className="space-y-3">
          <h2 id="description" className="text-xl font-semibold">
            0. Problem description
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Given an integer array and a target, return the indices of two
            numbers that add up to the target. You cannot use the same element
            twice. The original problem guarantees exactly one solution.
          </p>
          <p className="rounded-lg border bg-card p-3 font-mono text-sm">
            [2, 7, 11, 15], target = 9 → [0, 1]
          </p>
          <p className="text-xs text-muted-foreground">
            LC constraints: 2–10,000 elements; values and target from −10⁹ to
            10⁹. This interactive demo supports up to 50 elements.
          </p>
        </section>
        <section aria-labelledby="approach" className="space-y-3">
          <h2 id="approach" className="text-xl font-semibold">
            1. Approach
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Scan once. For each number, look for its complement in a hash map.
            If found, return both indices. Otherwise, store the current number
            and index. Checking before storing prevents using an element twice.
          </p>
          <div className="flex gap-3 text-sm">
            <span className="rounded-lg bg-neutral-500/15 px-3 py-2">
              Time <strong>O(n)</strong> average
            </span>
            <span className="rounded-lg bg-neutral-500/15 px-3 py-2">
              Space <strong>O(n)</strong>
            </span>
          </div>
        </section>
      </div>

      <section aria-labelledby="visualization" className="space-y-5">
        <h2 id="visualization" className="text-xl font-semibold">
          2. Visualization
        </h2>
        <div className="space-y-6 rounded-2xl border bg-linear-to-br from-card to-neutral-950/40 p-5 sm:p-7">
          <form
            onSubmit={applyInputs}
            className="flex flex-wrap items-end gap-4"
          >
            <div className="min-w-48 flex-1 space-y-2">
              <Label htmlFor="nums">Numbers</Label>
              <Input
                id="nums"
                value={arrayInput}
                onChange={(event) => setArrayInput(event.target.value)}
                aria-describedby={error ? "input-error" : undefined}
              />
            </div>
            <div className="w-28 space-y-2">
              <Label htmlFor="target">Target</Label>
              <Input
                id="target"
                value={targetInput}
                onChange={(event) => setTargetInput(event.target.value)}
              />
            </div>
            <Button type="submit">Apply inputs</Button>
          </form>
          {error && (
            <p
              id="input-error"
              role="alert"
              className="text-sm text-destructive"
            >
              {error}
            </p>
          )}
        </div>
        <TwoSumWorkspace
          nums={nums}
          target={target}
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
          Silver: current value or stored entry · Green: matching pair. Python
          is displayed as written; playback simulates its steps in the browser.
        </p>
      </section>
    </main>
  );
}
