import type { Metadata } from "next";
import { SurroundedRegionsPage } from "@/problems/graph/surrounded-regions/components/surrounded-regions-page";

export const metadata: Metadata = {
  title: "Surrounded Regions",
  description: "Visualize LeetCode 130 Surrounded Regions. Follow border marking, breadth-first search, and in-place capture step by step.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: "/problems/surrounded-regions" } : undefined,
  openGraph: {
    type: "article",
    title: "Surrounded Regions | LeetCode Visualizer",
    description: "Explore an interactive, step-by-step visualization of border-connected regions and BFS.",
  },
  twitter: {
    card: "summary",
    title: "Surrounded Regions | LeetCode Visualizer",
    description: "Explore an interactive, step-by-step visualization of border-connected regions and BFS.",
  },
};

export default function Page() {
  return <SurroundedRegionsPage />;
}
