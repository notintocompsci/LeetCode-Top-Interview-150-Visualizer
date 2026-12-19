"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { buildSteps, parseInput, type Input } from "../steps";
import { CourseScheduleIIWorkspace } from "./course-schedule-ii-workspace";

const example: Input = {
  numCourses: 4,
  prerequisites: [
    [1, 0],
    [2, 0],
    [3, 1],
    [3, 2],
  ],
};

export function CourseScheduleIIPage() {
  const [input, setInput] = useState<Input>(example);
  const [coursesText, setCoursesText] = useState(String(example.numCourses));
  const [prerequisitesText, setPrerequisitesText] = useState(
    JSON.stringify(example.prerequisites),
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
      setInput(parseInput(coursesText, prerequisitesText));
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
            210 / GRAPH · DFS
          </span>
          <span className="rounded-full bg-neutral-500/15 px-3 py-1 text-xs text-neutral-300">
            Medium
          </span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Course Schedule II<span className="text-primary">.</span>
        </h1>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <section aria-labelledby="description" className="space-y-3">
          <h2 id="description" className="text-xl font-semibold">
            0. Problem description
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            You must complete courses numbered 0 through numCourses − 1. Each
            pair [a, b] means course a requires course b first. Return any valid
            order for taking all courses, or [] if no order exists.
          </p>
          <p className="rounded-lg border bg-card p-3 font-mono text-xs sm:text-sm">
            numCourses = 2, prerequisites = [[1,0]] → [0,1]
          </p>
          <p className="text-xs text-muted-foreground">
            Adding [0,1] creates a cycle, so the answer becomes [].
          </p>
        </section>

        <section aria-labelledby="approach" className="space-y-3">
          <h2 id="approach" className="text-xl font-semibold">
            1. Approach
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Build a list of prerequisites for each course. DFS follows those
            prerequisites. A course in visiting is on the current path, so
            encountering it again reveals a cycle. Once all its prerequisites
            finish, move it to safe and append it to order. This naturally puts
            each prerequisite before the course that needs it. Check every
            course to cover disconnected groups.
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
          <div className="w-36 space-y-2">
            <Label htmlFor="num-courses">Number of courses</Label>
            <input
              id="num-courses"
              type="number"
              min="1"
              max="8"
              value={coursesText}
              onChange={(event) => setCoursesText(event.target.value)}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div className="min-w-64 flex-1 space-y-2">
            <Label htmlFor="prerequisites">Prerequisites · JSON</Label>
            <input
              id="prerequisites"
              value={prerequisitesText}
              onChange={(event) => setPrerequisitesText(event.target.value)}
              spellCheck={false}
              aria-describedby={error ? "input-error" : "input-help"}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <Button type="submit">Apply input</Button>
          <p id="input-help" className="w-full text-xs text-muted-foreground">
            Use 1–8 courses and up to 20 pairs. Each [a,b] means a depends on b.
          </p>
          {error && (
            <p
              id="input-error"
              role="alert"
              className="w-full text-sm text-destructive"
            >
              {error}
            </p>
          )}
        </form>

        <CourseScheduleIIWorkspace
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
          Blue is the active course, amber its prerequisite, violet a safe
          course, and rose a course still on the DFS path. The order fills as
          DFS finishes each course.
        </p>
      </section>
    </main>
  );
}
