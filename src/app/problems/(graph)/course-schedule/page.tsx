import type { Metadata } from "next";
import { CourseSchedulePage } from "@/problems/graph/course-schedule/components/course-schedule-page";

export const metadata: Metadata = {
  title: "Course Schedule",
  description:
    "Visualize LeetCode 207 Course Schedule with recursive DFS, cycle detection, and safe courses.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL
    ? { canonical: "/problems/course-schedule" }
    : undefined,
  openGraph: {
    type: "article",
    title: "Course Schedule | LeetCode Visualizer",
    description: "Step through prerequisite checks and DFS cycle detection.",
  },
  twitter: {
    card: "summary",
    title: "Course Schedule | LeetCode Visualizer",
    description: "Step through prerequisite checks and DFS cycle detection.",
  },
};

export default function Page() {
  return <CourseSchedulePage />;
}
