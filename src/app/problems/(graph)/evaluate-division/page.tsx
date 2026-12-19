import type { Metadata } from "next";
import { EvaluateDivisionPage } from "@/problems/graph/evaluate-division/components/evaluate-division-page";

export const metadata: Metadata = {
  title: "Evaluate Division",
  description:
    "Visualize LeetCode 399 Evaluate Division with a weighted graph and breadth-first search for each query.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL
    ? { canonical: "/problems/evaluate-division" }
    : undefined,
};

export default function Page() {
  return <EvaluateDivisionPage />;
}
