"use client";

import { animate, scroll } from "motion";
import { useEffect } from "react";

type ScrollOptions = NonNullable<Parameters<typeof scroll>[1]>;

/**
 * Scrollgebundene Effekte mit motion (animate + scroll):
 * - [data-scroll-progress]: dünner schwarzer Fortschrittsbalken oben
 * - [data-hero-text]: Hero-Text gleitet beim Runterscrollen leicht nach oben (Auflösen in Punkte: Halftone.tsx)
 * Bei "Bewegung reduzieren" passiert nichts.
 */
export function ScrollEffects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const stops: Array<() => void> = [];
    const linear = { ease: "linear" } as const;

    const bar = document.querySelector<HTMLElement>("[data-scroll-progress]");
    if (bar) stops.push(scroll(animate(bar, { scaleX: [0, 1] }, linear)));

    const hero = document.querySelector<HTMLElement>("[data-hero]");
    const text = document.querySelector<HTMLElement>("[data-hero-text]");
    const heroScroll: ScrollOptions = {
      target: hero ?? undefined,
      offset: ["start start", "end start"],
    };

    if (hero && text) {
      stops.push(scroll(animate(text, { y: [0, -60] }, linear), heroScroll));
    }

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
