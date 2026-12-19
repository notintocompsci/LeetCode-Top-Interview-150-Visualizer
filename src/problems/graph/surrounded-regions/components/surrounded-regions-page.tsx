"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { buildSteps } from "../steps";
import { SurroundedRegionsWorkspace } from "./surrounded-regions-workspace";

const initialBoard = [
  ["X", "X", "X", "X"],
  ["X", "O", "O", "X"],
  ["X", "X", "O", "X"],
  ["X", "O", "X", "X"],
];
const initialInput = JSON.stringify(initialBoard);
const exampleResult = JSON.stringify([
  ["X", "X", "X", "X"],
  ["X", "X", "X", "X"],
  ["X", "X", "X", "X"],
  ["X", "O", "X", "X"],
]);

function parseBoard(value: string): string[][] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(value);
  } catch {
    throw new Error(
      'Enter a board as JSON, for example [["X","O"],["O","X"]].',
    );
  }
  if (
    !Array.isArray(parsed) ||
    parsed.length < 1 ||
    parsed.length > 6 ||
    !Array.isArray(parsed[0]) ||
    parsed[0].length < 1 ||
    parsed[0].length > 6 ||
    !parsed.every(
      (row) =>
        Array.isArray(row) &&
        row.length === parsed[0].length &&
        row.every((cell) => cell === "X" || cell === "O"),
    )
  ) {
    throw new Error(
      'Enter a rectangular board of 1–6 rows and columns containing only "X" and "O".',
    );
  }
  return parsed as string[][];
}

export function SurroundedRegionsPage() {
  const [board, setBoard] = useState(initialBoard);
  const [boardInput, setBoardInput] = useState(initialInput);
  const [error, setError] = useState("");
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const steps = useMemo(() => buildSteps(board), [board]);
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
      setBoard(parseBoard(boardInput));
      setPlaying(false);
      setPosition(0);
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Invalid board.");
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
            130 / GRAPH · GENERAL
          </span>
          <span className="rounded-full bg-neutral-500/15 px-3 py-1 text-xs text-neutral-300">
            Medium
          </span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Surrounded Regions<span className="text-primary">.</span>
        </h1>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <section aria-labelledby="description" className="space-y-3">
          <h2 id="description" className="text-xl font-semibold">
            0. Problem description
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Capture every region of O cells that is surrounded by X cells. O
            cells connected to any border O stay unchanged. Modify the original
            board in place.
          </p>
          <p className="rounded-lg border bg-card p-3 font-mono text-xs sm:text-sm break-all">
            {initialInput} → {exampleResult}
          </p>
          <p className="text-xs text-muted-foreground">
            This interactive demo supports boards up to 6 × 6.
          </p>
        </section>
        <section aria-labelledby="approach" className="space-y-3">
          <h2 id="approach" className="text-xl font-semibold">
            1. Approach
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Mark each border O as T and enqueue it. Breadth-first search marks
            all connected O cells as safe. Finally, turn remaining O cells into
            X and restore every T to O.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="rounded-lg bg-neutral-500/15 px-3 py-2">
              Time <strong>O(mn)</strong>
            </span>
            <span className="rounded-lg bg-neutral-500/15 px-3 py-2">
              Extra space <strong>O(mn)</strong>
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
            <Label htmlFor="board">Board · JSON rows</Label>
            <textarea
              id="board"
              value={boardInput}
              onChange={(event) => setBoardInput(event.target.value)}
              rows={2}
              spellCheck={false}
              aria-describedby={error ? "board-error" : "board-help"}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <p id="board-help" className="text-xs text-muted-foreground">
              Use &quot;X&quot; and &quot;O&quot; as quoted strings.
            </p>
          </div>
          <Button type="submit">Apply board</Button>
          {error && (
            <p
              id="board-error"
              role="alert"
              className="w-full text-sm text-destructive"
            >
              {error}
            </p>
          )}
        </form>
        <SurroundedRegionsWorkspace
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
          Violet T cells are safe; the queue shows which cells BFS will explore
          next. Playback follows the supplied Python solution.
        </p>
      </section>
    </main>
  );
}
