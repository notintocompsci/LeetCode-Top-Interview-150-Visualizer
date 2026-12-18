"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function WorkspaceStats({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="xl:hidden">
        <button type="button" aria-expanded={open} aria-controls="workspace-stats" onClick={() => setOpen(!open)} className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-neutral-300 hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white">
          <span>Variables &amp; stats</span>
          <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform duration-300 motion-reduce:transition-none", open && "rotate-180")} />
        </button>
        <div id="workspace-stats" aria-hidden={!open} inert={!open} className={cn("grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none", open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
          <div className="min-h-0 overflow-hidden">
            <aside className="grid gap-7 border-t p-5 sm:grid-cols-3">{children}</aside>
          </div>
        </div>
      </div>
      <aside className="hidden space-y-8 p-5 xl:block">{children}</aside>
    </>
  );
}
