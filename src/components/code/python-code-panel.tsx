"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type PythonCodePanelProps = {
  code: string;
  activeLine: number;
  height?: string;
};

const tokenPattern =
  /#[^\n]*|(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(?:class|def|for|while|in|if|else|elif|return|del|None|True|False|and|or|not|is)\b|\b(?:self|List|Node|LRUCache|int|len|enumerate|range)\b|\b\d+\b|(?:==|!=|<=|>=|->|[=+\-*/<>])/g;

function tokenColor(token: string): string {
  if (token.startsWith("#")) return "text-neutral-500";
  if (token.startsWith('"') || token.startsWith("'")) return "text-amber-300";
  if (/^\d+$/.test(token)) return "text-orange-300";
  if (/^(None|True|False)$/.test(token)) return "text-rose-300";
  if (
    /^(class|def|for|while|in|if|else|elif|return|del|and|or|not|is)$/.test(
      token,
    )
  ) {
    return "text-violet-300";
  }
  if (/^(self|List|Node|LRUCache|int|len|enumerate|range)$/.test(token)) {
    return "text-cyan-300";
  }
  return "text-rose-200";
}

function colorize(line: string) {
  const parts = [];
  let cursor = 0;

  for (const match of line.matchAll(tokenPattern)) {
    const start = match.index;
    if (start > cursor) parts.push(line.slice(cursor, start));
    parts.push(
      <span key={start} className={tokenColor(match[0])}>
        {match[0]}
      </span>,
    );
    cursor = start + match[0].length;
  }

  if (cursor < line.length) parts.push(line.slice(cursor));
  return parts;
}

export function PythonCodePanel({
  code,
  activeLine,
  height,
}: PythonCodePanelProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!height || !containerRef.current) return;
    const container = containerRef.current;
    const active = container.querySelector<HTMLElement>(
      `[data-line="${activeLine}"]`,
    );
    if (active) {
      container.scrollTo({
        top: Math.max(0, active.offsetTop - container.offsetTop - 80),
        behavior: "smooth",
      });
    }
  }, [activeLine, height]);

  return (
    <div ref={containerRef} className={cn("overflow-auto py-4", height)}>
      <pre className="min-w-max font-mono text-[13px] leading-7 text-neutral-300">
        <code>
          {code.split("\n").map((line, index, lines) =>
            line.trim() ? (
              <span
                key={index}
                data-line={index + 1}
                className={cn(
                  "block border-l-2 border-transparent pr-5",
                  activeLine === index + 1 &&
                    "border-neutral-300 bg-neutral-500/20",
                )}
              >
                <span
                  aria-hidden="true"
                  className="mr-4 inline-block w-8 text-right text-neutral-500"
                >
                  {index + 1}
                </span>
                {colorize(line)}
              </span>
            ) : lines[index - 1]?.trim() ? (
              <span key={index} aria-hidden="true" className="block h-3" />
            ) : null,
          )}
        </code>
      </pre>
    </div>
  );
}
