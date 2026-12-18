import { ProblemCard } from "@/components/problems/problem-card";

const problems = [
  {
    number: 1,
    name: "Two Sum",
    difficulty: "Easy",
    pattern: "Hash Map",
    href: "/problems/two-sum",
  },
  {
    number: 48,
    name: "Rotate Image",
    difficulty: "Medium",
    pattern: "Matrix · Layer Rotation",
    href: "/problems/rotate-image",
  },
  {
    number: 146,
    name: "LRU Cache",
    difficulty: "Medium",
    pattern: "Hash Map · Doubly Linked List",
    href: "/problems/lru-cache",
  },
] as const;

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center gap-8 px-6 py-24">
        <p className="font-mono text-xs tracking-[0.25em] text-muted-foreground">
          LEETCODE / VISUALIZER
        </p>
        <h1 className="text-5xl font-medium leading-tight tracking-tight sm:text-7xl">
          Understand every<br />
          <span className="bg-linear-to-b from-white to-neutral-500 bg-clip-text text-transparent">
            step.
          </span>
        </h1>
        <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
          A personal collection of solutions, explained through interactive
          visualizations. One problem at a time.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {problems.map((problem) => (
            <ProblemCard key={problem.number} {...problem} />
          ))}
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
          Explore the logic. See the pattern.
        </p>
      </div>
    </main>
  );
}
