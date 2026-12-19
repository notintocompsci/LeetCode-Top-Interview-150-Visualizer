---
name: implement
description: Implement a new LeetCode problem page in this visualizer using the creator's solution, synchronized playback, and the established problem-page layout. Use when adding or substantially revising a problem visualization in this repository.
---

# Implement a problem page

Read and follow [Code Writing](../code-writing/SKILL.md) before editing problem code. Apply its readable TypeScript and JSX layout throughout the page and workspace.

Work within this frontend-only Next.js, Tailwind CSS, and shadcn/ui project. Group each problem by the primary category shown on the landing page (the part of its pattern before ` · `). Put its route at `src/app/problems/(category)/<slug>/page.tsx` using a Next.js route group so the public URL stays `/problems/<slug>`. Put its supplied solution, step logic, and problem-specific components in `src/problems/category/<slug>/`. Use lowercase kebab-case category folder names, such as `hash-map`, `matrix`, `graph`, and `linked-list`; reuse an existing category folder when possible. Reuse shared UI only when it serves multiple problems.

Follow the creator's Python solution and algorithmic order. Display their code as supplied, with syntax coloring and an active-line highlight. Generate deterministic state snapshots in the browser so play/pause, previous/next, reset, and timeline seeking remain consistent. Keep playback at a fixed speed; the UI has no speed selector. Validate editable inputs and show a clear result or end state. Do not add a Python runtime or backend.

Keep the page concise and in this order: **0. Problem description**, **1. Approach** with time and space complexity, **2. Visualization**, and **3. Code**. The code may live in the left pane of the visualization workspace instead of a separate section. Use a 2D sandbox by default: code on the left, data structures in the center, variables or useful counters on the right, and playback controls with a timeline below. Show each data structure in a form that makes the algorithm's behavior clear. Keep the layout responsive and code readable with sensible line spacing and visual gaps between logical blocks. Use 3D only when the user requests it or it materially clarifies the problem.

Preserve the established dark charcoal theme, subtle neutral accents, Satoshi for interface text, and monospace for code. The star background belongs to the root layout. On the landing page, each problem card shows only the problem number, name, difficulty, and pattern. Add route-specific metadata with an accurate title and description.

Check the installed Next.js documentation referenced by `AGENTS.md` before changing Next.js conventions. Run lint, typecheck, and a production build. Verify the algorithm's trace against meaningful examples and edge cases, especially operations that move, replace, or remove data. If the creator has not supplied a solution, request it before inventing one.
