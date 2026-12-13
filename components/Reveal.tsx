"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Verzögerung in Sekunden, z. B. für gestaffelte Elemente im Hero */
  delay?: number;
  /** "scroll" = beim Hineinscrollen einblenden, "load" = direkt beim Laden */
  trigger?: "scroll" | "load";
};

/**
 * Sanftes Einblenden von unten. Die zentrale Stelle für Animationen auf der Seite.
 * Wer in den Systemeinstellungen "Bewegung reduzieren" aktiviert hat, sieht den Inhalt sofort
 * (Regel für [data-reveal] in app/globals.css).
 */
export function Reveal({ children, className, delay = 0, trigger = "scroll" }: RevealProps) {
  const visible = { opacity: 1, y: 0 };

  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 24 }}
      {...(trigger === "load"
        ? { animate: visible }
        : { whileInView: visible, viewport: { once: true, margin: "-80px" } })}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
