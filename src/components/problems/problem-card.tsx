import Link from "next/link";

type ProblemCardProps = {
  number: number;
  name: string;
  difficulty: "Easy" | "Medium" | "Hard";
  pattern: string;
  href: string;
};

export function ProblemCard({ number, name, difficulty, pattern, href }: ProblemCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-xl border border-white/10 bg-neutral-950/75 p-6 shadow-xl backdrop-blur-md transition-colors hover:border-white/30 hover:bg-neutral-900/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <span className="font-mono text-sm text-neutral-400">
          {String(number).padStart(3, "0")}
        </span>
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-neutral-300">
          {difficulty}
        </span>
      </div>
      <h2 className="text-2xl font-medium tracking-tight text-foreground">{name}</h2>
      <p className="mt-3 text-sm text-muted-foreground">{pattern}</p>
    </Link>
  );
}
