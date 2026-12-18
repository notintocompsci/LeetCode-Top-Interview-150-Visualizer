"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";

const StarfieldCanvas = dynamic(() => import("./starfield-canvas"), { ssr: false });

class SpaceBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function SpaceBackground() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAnimate(!preference.matches && !document.hidden);
    update();
    preference.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);

    return () => {
      preference.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <div className="absolute inset-0 opacity-45" style={{
        backgroundImage: "radial-gradient(1px 1px at 15% 20%, white, transparent), radial-gradient(1px 1px at 70% 60%, white, transparent)",
        backgroundSize: "89px 113px, 137px 151px",
      }} />
      <SpaceBoundary>
        <StarfieldCanvas animate={animate} />
      </SpaceBoundary>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_15%,#090909_100%)] opacity-65" />
    </div>
  );
}
