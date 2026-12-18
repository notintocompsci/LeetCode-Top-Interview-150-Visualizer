"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type Problem = {
  number: number;
  name: string;
  difficulty: "Easy" | "Medium" | "Hard";
  pattern: string;
  href: string;
};

export function PatternList({ problems }: { problems: readonly Problem[] }) {
  const [openPattern, setOpenPattern] = useState<string | null>(null);
  const patterns = [...new Set(problems.map((problem) => problem.pattern.split(" · ")[0]))];

  return (
    <div className="mt-4 max-w-xl space-y-2">
      {patterns.map((pattern) => {
        const entries = problems.filter((problem) => problem.pattern.split(" · ")[0] === pattern);
        const open = openPattern === pattern;
        const panelId = `pattern-${pattern.toLowerCase().replaceAll(" ", "-")}`;
        return (
          <div key={pattern} className={cn("overflow-hidden rounded-lg border border-white/10 bg-neutral-950/75 backdrop-blur-md transition-colors duration-300", open && "border-white/20")}>
            <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpenPattern(open ? null : pattern)} className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3 text-left transition-colors hover:bg-neutral-900/85 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white">
              <span className="text-base font-medium">{pattern}</span>
              <span className="flex items-center gap-3 text-xs text-muted-foreground">
                {entries.length}
                <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform duration-300 motion-reduce:transition-none", open && "rotate-180")} />
              </span>
            </button>
            <div id={panelId} className={cn("grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none", open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} aria-hidden={!open} inert={!open}>
              <div className="min-h-0 overflow-hidden">
                <ul className="border-t border-white/10">
                  {entries.map((problem) => (
                    <li key={problem.number} className="border-b border-white/5 last:border-b-0">
                      <Link href={problem.href} className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-neutral-900/85 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white">
                        <span className="w-9 shrink-0 font-mono text-xs text-neutral-500">{String(problem.number).padStart(3, "0")}</span>
                        <span className="min-w-0 flex-1 text-sm font-medium">{problem.name}</span>
                        <span className="text-xs text-muted-foreground">{problem.difficulty}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
