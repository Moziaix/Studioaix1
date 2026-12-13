"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

/** Wörter unter „a creative studio for“, jedes mit eigener Farbwelt (siehe app/globals.css) */
const WORDS = [
  { word: "the people", theme: "paper" },
  { word: "future", theme: "blue" },
  { word: "impact", theme: "ink" },
  { word: "art", theme: "ice" },
  { word: "sustainability", theme: "blue" },
  { word: "you", theme: "ink" },
] as const;

/** Zeit pro Wort in ms */
const INTERVAL = 2200;

/**
 * Wechselndes Wort mit Farbwechsel der ganzen Seite.
 * Pausiert, sobald die Kamerafahrt läuft (ZoomScene setzt data-hero-moving auf <html>),
 * und meldet jeden Wechsel mit „hero:change“, damit der Zoom das aktuelle Bild verwendet.
 * Bei „Bewegung reduzieren“ bleibt das erste Wort stehen.
 */
export function WordSwitch() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (root.dataset.heroMoving !== undefined || document.hidden) return;
      setIndex((i) => (i + 1) % WORDS.length);
    }, INTERVAL);
    return () => {
      clearInterval(timer);
      delete root.dataset.heroTheme;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const theme = WORDS[index].theme;
    if (theme === "paper") delete root.dataset.heroTheme;
    else root.dataset.heroTheme = theme;
    window.dispatchEvent(new Event("hero:change"));
  }, [index]);

  return (
    <span className="relative block overflow-hidden pb-[0.12em]" aria-hidden="true">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={WORDS[index].word}
          className="block"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={() => window.dispatchEvent(new Event("hero:change"))}
        >
          {WORDS[index].word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Ganzer Satz für Suchmaschinen und Screenreader */
export const WORD_SWITCH_TEXT = `a creative studio for ${WORDS.map((w) => w.word).join(", ")}`;
