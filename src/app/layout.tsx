import type { Metadata } from "next";
import { SpaceBackground } from "@/components/background/space-background";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  title: {
    default: "LeetCode Visualizer | Interactive Algorithm Walkthroughs",
    template: "%s | LeetCode Visualizer",
  },
  description:
    "Explore personal Python solutions to LeetCode problems through step-by-step code, data structure visualizations, and interactive playback.",
  keywords: [
    "LeetCode visualizer",
    "algorithm visualization",
    "Python solutions",
    "Two Sum",
    "Rotate Image",
    "LRU Cache",
  ],
  robots: { index: true, follow: true },
  alternates: process.env.NEXT_PUBLIC_SITE_URL
    ? { canonical: "/" }
    : undefined,
  openGraph: {
    type: "website",
    siteName: "LeetCode Visualizer",
    title: "LeetCode Visualizer | Interactive Algorithm Walkthroughs",
    description:
      "Follow personal Python solutions step by step with interactive algorithm visualizations.",
  },
  twitter: {
    card: "summary",
    title: "LeetCode Visualizer | Interactive Algorithm Walkthroughs",
    description:
      "Follow personal Python solutions step by step with interactive algorithm visualizations.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="preconnect"
          href="https://cdn.fontshare.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SpaceBackground />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
