import type { Metadata } from "next";
import { CombinationsPage } from "@/problems/backtracking/combinations/components/combinations-page";

export const metadata: Metadata = {
  title: "Combinations",
  description:
    "Visualize LeetCode 77 Combinations with recursive backtracking, choices, and saved combinations.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL
    ? { canonical: "/problems/combinations" }
    : undefined,
  openGraph: {
    type: "article",
    title: "Combinations | LeetCode Visualizer",
    description: "Step through backtracking to generate every k-combination.",
  },
  twitter: {
    card: "summary",
    title: "Combinations | LeetCode Visualizer",
    description: "Step through backtracking to generate every k-combination.",
  },
};

export default function Page() {
  return <CombinationsPage />;
}
