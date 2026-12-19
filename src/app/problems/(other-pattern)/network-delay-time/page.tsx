import type { Metadata } from "next";
import { NetworkDelayTimePage } from "@/problems/other-pattern/network-delay-time/components/network-delay-time-page";

export const metadata: Metadata = {
  title: "Network Delay Time",
  description:
    "Visualize LeetCode 743 Network Delay Time with Dijkstra's algorithm, a min heap, and shortest arrival times.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL
    ? { canonical: "/problems/network-delay-time" }
    : undefined,
  openGraph: {
    type: "article",
    title: "Network Delay Time | LeetCode Visualizer",
    description: "Step through Dijkstra's algorithm and signal arrival times.",
  },
  twitter: {
    card: "summary",
    title: "Network Delay Time | LeetCode Visualizer",
    description: "Step through Dijkstra's algorithm and signal arrival times.",
  },
};

export default function Page() {
  return <NetworkDelayTimePage />;
}
