"use client";

import { useEffect, useState } from "react";

interface NetworkInformationLike {
  saveData?: boolean;
}

export function HeroVideo() {
  const [shouldRenderVideo, setShouldRenderVideo] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const connection = (
      navigator as Navigator & { connection?: NetworkInformationLike }
    ).connection;

    if (prefersReducedMotion || connection?.saveData) {
      return;
    }

    let cancelled = false;
    const activate = () => {
      if (!cancelled) {
        setShouldRenderVideo(true);
      }
    };

    if (typeof window.requestIdleCallback === "function") {
      const idleId = window.requestIdleCallback(activate, { timeout: 1200 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback?.(idleId);
      };
    }

    const timerId = window.setTimeout(activate, 300);
    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, []);

  if (!shouldRenderVideo) {
    return null;
  }

  return (
    <video
      className="home-hero__video"
      src="/shalomfinal-mobile.mp4"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
    />
  );
}
