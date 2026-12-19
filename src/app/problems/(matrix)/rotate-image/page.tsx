import type { Metadata } from "next";
import { RotateImagePage } from "@/problems/matrix/rotate-image/components/rotate-image-page";

export const metadata: Metadata = {
  title: "Rotate Image",
  description: "Visualize LeetCode 48 Rotate Image. Follow each in-place four-cell rotation in a matrix, synchronized with the Python solution.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: "/problems/rotate-image" } : undefined,
  openGraph: {
    type: "article",
    title: "Rotate Image | LeetCode Visualizer",
    description: "Explore an interactive, step-by-step visualization of in-place matrix rotation.",
  },
  twitter: {
    card: "summary",
    title: "Rotate Image | LeetCode Visualizer",
    description: "Explore an interactive, step-by-step visualization of in-place matrix rotation.",
  },
};

export default function Page() {
  return <RotateImagePage />;
}
