# LeetCode-Top-Interview-150-Visualizer

An interactive, frontend-only collection of the creator's Python solutions. Follow each algorithm line by line while its data structures update in a 2D workspace. Built with Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, and Three.js for the shared star background.

## Preview

![Two Sum visualization workspace](docs/images/two-sum-workspace.png)

## Problems

| Problem | Pattern | Complexity |
| --- | --- | --- |
| Two Sum (`/problems/two-sum`) | Hash map | O(n) average time · O(n) space |
| LRU Cache (`/problems/lru-cache`) | Hash map + doubly linked list | O(1) average get/put · O(capacity) space |

Each page includes a short description, approach, code with Python syntax highlighting, and playback controls. You can change the inputs and step backward or forward through the trace.

## Run locally

```sh
npm install
npm run dev
```

Open `http://localhost:3000`. To check a production build:

```sh
npm run lint
npm run typecheck
npm run build -- --webpack
```

The app uses static export; production files are written to `out/`.

## Deployment and SEO

Page titles, descriptions, Open Graph metadata, and an SVG favicon are included. Set `NEXT_PUBLIC_SITE_URL` to your deployed site's public origin before building so canonical URLs use the correct domain. See `.env.example`.

```sh
NEXT_PUBLIC_SITE_URL=https://your-domain.example npm run build -- --webpack
```

## Project structure

- `src/app/`: routes, metadata, root layout, global styles, and favicon. Problem routes are grouped by category under `src/app/problems/(category)/` without changing their URLs.
- `src/problems/<category>/<slug>/`: each problem's solution, trace logic, and workspace, grouped by its primary landing-page category (`hash-map`, `matrix`, `graph`, or `linked-list`).
- `src/components/code/`: shared Python syntax highlighting.
- `src/components/problems/`: landing-page problem cards.
- `src/components/ui/`: shared shadcn components.
- `src/components/background/`: Three.js starfield.

Give each new problem its own folder under its category in `src/problems/`. Move components into shared directories only when multiple problems use them.

The repository includes an [Implement skill](skills/implement/SKILL.md) for adding future problem pages with the same structure and playback behavior. `AGENTS.md` points agents to it.

## Disclaimer

The code, explanations, and visualizations reflect the creator's own solutions and interpretations. This is an independent personal project, not an official LeetCode resource or an endorsement by LeetCode. Interactive traces simulate the displayed Python code in the browser; they do not execute Python.
