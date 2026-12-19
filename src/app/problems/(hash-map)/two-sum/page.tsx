import type { Metadata } from "next";
import { TwoSumPage } from "@/problems/hash-map/two-sum/components/two-sum-page";

export const metadata: Metadata = {
  title: "Two Sum",
  description:
    "Visualize a personal Python solution to Two Sum. Follow the hash map, complement lookup, and code line by line with interactive playback.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL
    ? { canonical: "/problems/two-sum" }
    : undefined,
  openGraph: {
    type: "article",
    title: "Two Sum | LeetCode Visualizer",
    description:
      "Explore a step-by-step hash map visualization for the Two Sum problem.",
  },
  twitter: {
    card: "summary",
    title: "Two Sum | LeetCode Visualizer",
    description:
      "Explore a step-by-step hash map visualization for the Two Sum problem.",
  },
};

export default function Page() {
  return <TwoSumPage />;
}
