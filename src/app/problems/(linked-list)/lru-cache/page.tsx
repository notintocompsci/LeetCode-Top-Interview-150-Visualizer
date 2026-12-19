import type { Metadata } from "next";
import { LruCachePage } from "@/problems/linked-list/lru-cache/components/lru-cache-page";

export const metadata: Metadata = {
  title: "LRU Cache",
  description:
    "Visualize a personal Python LRU Cache solution. Step through get, put, hash map lookups, linked list updates, and eviction.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL
    ? { canonical: "/problems/lru-cache" }
    : undefined,
  openGraph: {
    type: "article",
    title: "LRU Cache | LeetCode Visualizer",
    description:
      "Explore an interactive LRU Cache visualization with a hash map and doubly linked list.",
  },
  twitter: {
    card: "summary",
    title: "LRU Cache | LeetCode Visualizer",
    description:
      "Explore an interactive LRU Cache visualization with a hash map and doubly linked list.",
  },
};

export default function Page() {
  return <LruCachePage />;
}
