import type { Metadata } from "next";
import { GameOfLifePage } from "@/problems/matrix/game-of-life/components/game-of-life-page";

export const metadata: Metadata = {
  title: "Game of Life",
  description: "Visualize LeetCode 289 Game of Life. Follow neighbor counts, queued changes, and the in-place board update step by step.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: "/problems/game-of-life" } : undefined,
  openGraph: {
    type: "article",
    title: "Game of Life | LeetCode Visualizer",
    description: "Explore an interactive, step-by-step visualization of one Game of Life generation.",
  },
  twitter: {
    card: "summary",
    title: "Game of Life | LeetCode Visualizer",
    description: "Explore an interactive, step-by-step visualization of one Game of Life generation.",
  },
};

export default function Page() {
  return <GameOfLifePage />;
}
