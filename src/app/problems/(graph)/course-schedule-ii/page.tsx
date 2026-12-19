import type { Metadata } from "next";
import { CourseScheduleIIPage } from "@/problems/graph/course-schedule-ii/components/course-schedule-ii-page";

export const metadata: Metadata = {
  title: "Course Schedule II",
  description:
    "Visualize LeetCode 210 Course Schedule II with recursive DFS, cycle detection, and a valid course order.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL
    ? { canonical: "/problems/course-schedule-ii" }
    : undefined,
  openGraph: {
    type: "article",
    title: "Course Schedule II | LeetCode Visualizer",
    description:
      "Watch DFS build a valid course order after prerequisites finish.",
  },
  twitter: {
    card: "summary",
    title: "Course Schedule II | LeetCode Visualizer",
    description:
      "Watch DFS build a valid course order after prerequisites finish.",
  },
};

export default function Page() {
  return <CourseScheduleIIPage />;
}
