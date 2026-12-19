"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { buildSteps } from "../steps";
import { RotateImageWorkspace } from "./rotate-image-workspace";

const initialMatrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
const initialInput = "[[1,2,3],[4,5,6],[7,8,9]]";

function parseMatrix(value: string): number[][] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(value);
  } catch {
    throw new Error("Enter a matrix as JSON, for example [[1,2],[3,4]].");
  }
  if (
    !Array.isArray(parsed) ||
    parsed.length < 1 ||
    parsed.length > 6 ||
    !parsed.every(
      (row) =>
        Array.isArray(row) &&
        row.length === parsed.length &&
        row.every(
          (cell) => Number.isSafeInteger(cell) && Math.abs(cell) <= 1000,
        ),
    )
  ) {
    throw new Error(
      "Enter a square matrix of 1–6 rows with integers from −1000 to 1000.",
    );
  }
  return parsed as number[][];
}

export function RotateImagePage() {
  const [matrix, setMatrix] = useState(initialMatrix);
  const [matrixInput, setMatrixInput] = useState(initialInput);
  const [error, setError] = useState("");
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const steps = useMemo(() => buildSteps(matrix), [matrix]);
  const atEnd = position === steps.length - 1;

  useEffect(() => {
    if (!playing || atEnd) return;
    const timer = setTimeout(() => {
      setPosition(position + 1);
      if (position + 1 === steps.length - 1) setPlaying(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [playing, atEnd, position, steps.length]);

  function applyInput(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const next = parseMatrix(matrixInput);
      setPlaying(false);
      setPosition(0);
      setMatrix(next);
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Invalid matrix.");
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
            48 / MATRIX · LAYER ROTATION
          </span>
          <span className="rounded-full bg-neutral-500/15 px-3 py-1 text-xs text-neutral-300">
            Medium
          </span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Rotate Image<span className="text-primary">.</span>
        </h1>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <section aria-labelledby="description" className="space-y-3">
          <h2 id="description" className="text-xl font-semibold">
            0. Problem description
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Given an n × n matrix, rotate it 90° clockwise in place. Modify the
            original matrix without returning another one.
          </p>
          <p className="rounded-lg border bg-card p-3 font-mono text-xs sm:text-sm">
            [[1,2,3],[4,5,6],[7,8,9]] → [[7,4,1],[8,5,2],[9,6,3]]
          </p>
          <p className="text-xs text-muted-foreground">
            This interactive demo supports matrices up to 6 × 6.
          </p>
        </section>
        <section aria-labelledby="approach" className="space-y-3">
          <h2 id="approach" className="text-xl font-semibold">
            1. Approach
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Work from the outer layer inward. For each offset, save the top
            value, then move left to top, bottom to left, right to bottom, and
            the saved value to right. Shrink both boundaries after a layer.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="rounded-lg bg-neutral-500/15 px-3 py-2">
              Time <strong>O(n²)</strong>
            </span>
            <span className="rounded-lg bg-neutral-500/15 px-3 py-2">
              Extra space <strong>O(1)</strong>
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
            <Label htmlFor="matrix">Matrix · JSON rows</Label>
            <textarea
              id="matrix"
              value={matrixInput}
              onChange={(event) => setMatrixInput(event.target.value)}
              rows={2}
              spellCheck={false}
              aria-describedby={error ? "matrix-error" : "matrix-help"}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <p id="matrix-help" className="text-xs text-muted-foreground">
              Example: [[1,2],[3,4]]
            </p>
          </div>
          <Button type="submit">Apply matrix</Button>
          {error && (
            <p
              id="matrix-error"
              role="alert"
              className="w-full text-sm text-destructive"
            >
              {error}
            </p>
          )}
        </form>
        <RotateImageWorkspace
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
          Blue marks the source; green marks the cell just written. Playback
          follows the supplied Python solution line by line.
        </p>
      </section>
    </main>
  );
}
