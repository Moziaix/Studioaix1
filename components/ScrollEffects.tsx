"use client";

import { animate, scroll } from "motion";
import { useEffect } from "react";

/**
 * Scrollgebundene Effekte mit motion (animate + scroll):
 * - [data-scroll-progress]: dünner schwarzer Fortschrittsbalken oben
 * Bei "Bewegung reduzieren" passiert nichts.
 */
export function ScrollEffects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const stops: Array<() => void> = [];
    const linear = { ease: "linear" } as const;

    const bar = document.querySelector<HTMLElement>("[data-scroll-progress]");
    if (bar) stops.push(scroll(animate(bar, { scaleX: [0, 1] }, linear)));

    return () => stops.forEach((stop) => stop());
  }, []);

  return (
    <div
      aria-hidden="true"
      data-scroll-progress
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-ink motion-reduce:hidden"
    />
  );
}
