"use client";

import { useEffect, useState } from "react";

interface NetworkInformationLike {
  saveData?: boolean;
}

export function HeroVideo() {
  const [shouldRenderVideo, setShouldRenderVideo] = useState(true);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const connection = (
      navigator as Navigator & { connection?: NetworkInformationLike }
    ).connection;

    if (prefersReducedMotion || connection?.saveData) {
      const id = window.requestAnimationFrame(() => setShouldRenderVideo(false));
      return () => window.cancelAnimationFrame(id);
    }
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
      preload="auto"
      aria-hidden="true"
    />
  );
}
