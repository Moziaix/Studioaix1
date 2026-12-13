"use client";

import { animate, scroll } from "motion";
import { useEffect } from "react";

type ScrollOptions = NonNullable<Parameters<typeof scroll>[1]>;

/**
 * Scrollgebundene Effekte mit motion (animate + scroll):
 * - [data-scroll-progress]: dünner gelber Fortschrittsbalken oben
 * - [data-hero-media]: Titelbild zoomt und wandert beim Scrollen langsam (Parallax)
 * - [data-hero-text]: Hero-Text blendet beim Runterscrollen aus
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
    const media = document.querySelector<HTMLElement>("[data-hero-media]");
    const text = document.querySelector<HTMLElement>("[data-hero-text]");
    const heroScroll: ScrollOptions = {
      target: hero ?? undefined,
      offset: ["start start", "end start"],
    };

    if (hero && media) {
      stops.push(
        scroll(animate(media, { scale: [1.05, 1.2], y: ["0%", "8%"] }, linear), heroScroll),
      );
    }
    if (hero && text) {
      stops.push(scroll(animate(text, { opacity: [1, 0], y: [0, -80] }, linear), heroScroll));
    }

    return () => stops.forEach((stop) => stop());
  }, []);

  return (
    <div
      aria-hidden="true"
      data-scroll-progress
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-yellow motion-reduce:hidden"
    />
  );
}
