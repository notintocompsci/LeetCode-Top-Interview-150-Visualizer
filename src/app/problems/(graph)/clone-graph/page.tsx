import type { Metadata } from "next";
import { CloneGraphPage } from "@/problems/graph/clone-graph/components/clone-graph-page";

export const metadata: Metadata = {
  title: "Clone Graph",
  description: "Visualize LeetCode 133 Clone Graph with recursive DFS, memoized node copies, and cycle handling.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: "/problems/clone-graph" } : undefined,
  openGraph: { type: "article", title: "Clone Graph | LeetCode Visualizer", description: "Step through DFS as a graph is deep copied node by node." },
  twitter: { card: "summary", title: "Clone Graph | LeetCode Visualizer", description: "Step through DFS as a graph is deep copied node by node." },
};

export default function Page() { return <CloneGraphPage />; }
