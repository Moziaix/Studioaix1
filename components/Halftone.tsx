"use client";

import { useEffect, useRef, type ReactNode } from "react";

type HalftoneProps = {
  children: ReactNode;
  className?: string;
  /**
   * "out" = löst sich beim Runterscrollen in Punkte auf (Startbereich),
   * "in" = kommt als grobe Punkte ins Bild und wird beim Scrollen wieder klare Schrift
   */
  mode?: "out" | "in";
};

/** Zellgröße in CSS-Pixeln am Anfang und am Ende des Effekts */
const CELL_START = 5;
const CELL_END = 30;

/**
 * Halftone-Effekt: Beim Runterscrollen löst sich der Text in Rasterpunkte auf.
 * Der Text wird unsichtbar in ein Canvas gezeichnet, in ein grobes Raster verkleinert
 * und als Punkte wieder ausgegeben. Je weiter gescrollt, desto gröber und kleiner die Punkte.
 * Fortschritt = wie weit der Abschnitt [data-hero] schon aus dem Bild gescrollt ist.
 * Bei "Bewegung reduzieren" bleibt der normale Text stehen.
 */
export function Halftone({ children, className = "", mode = "out" }: HalftoneProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wrapEl = wrap.current!;
    const contentEl = content.current!;
    const out = canvas.current!;
    const ctx = out.getContext("2d")!;
    const hero = wrapEl.closest<HTMLElement>("[data-hero]") ?? wrapEl;

    const source = document.createElement("canvas");
    const sctx = source.getContext("2d")!;
    const tiny = document.createElement("canvas");
    const tctx = tiny.getContext("2d", { willReadFrequently: true })!;

    let width = 0;
    let height = 0;
    let lastP = -1;
    let frame = 0;

    // Text Zeichen für Zeichen an der echten Position ins Quell-Canvas zeichnen
    const paintSource = () => {
      const box = wrapEl.getBoundingClientRect();
      width = Math.ceil(box.width);
      height = Math.ceil(box.height);
      source.width = width;
      source.height = height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      out.width = Math.ceil(width * dpr);
      out.height = Math.ceil(height * dpr);
      out.style.width = `${width}px`;
      out.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      sctx.clearRect(0, 0, width, height);
      const walker = document.createTreeWalker(contentEl, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.textContent ?? "";
        const style = getComputedStyle(node.parentElement!);
        sctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        sctx.fillStyle = style.color;
        sctx.textBaseline = "alphabetic";
        const ascent = sctx.measureText("Hg").fontBoundingBoxAscent;
        for (let i = 0; i < text.length; i++) {
          if (!text[i].trim()) continue;
          range.setStart(node, i);
          range.setEnd(node, i + 1);
          const r = range.getClientRects()[0];
          if (!r) continue;
          sctx.fillText(text[i], r.left - box.left, r.top - box.top + ascent);
        }
      }
      lastP = -1;
    };

    const draw = () => {
      frame = 0;
      let p: number;
      if (mode === "out") {
        const rect = hero.getBoundingClientRect();
        p = Math.min(1, Math.max(0, -rect.top / (rect.height * 0.8)));
      } else {
        // unten im Bild = grob, ab einem Drittel von oben = klar
        const vh = window.innerHeight;
        const top = wrapEl.getBoundingClientRect().top;
        p = Math.min(1, Math.max(0, (top - vh * 0.3) / (vh * 0.6)));
      }
      if (Math.abs(p - lastP) < 0.002) return;
      lastP = p;

      const active = p > 0.01;
      contentEl.style.opacity = active ? "0" : "";
      out.style.visibility = active ? "visible" : "hidden";
      ctx.clearRect(0, 0, width, height);
      if (!active || (mode === "out" && p >= 1)) return;

      const cell = CELL_START + (CELL_END - CELL_START) * p * p;
      const cols = Math.ceil(width / cell);
      const rows = Math.ceil(height / cell);
      tiny.width = cols;
      tiny.height = rows;
      tctx.imageSmoothingEnabled = true;
      tctx.imageSmoothingQuality = "high";
      tctx.drawImage(source, 0, 0, cols * cell, rows * cell, 0, 0, cols, rows);
      const data = tctx.getImageData(0, 0, cols, rows).data;

      // "out": zum Ende hin werden die Punkte etwas kleiner und blenden in die Punktefläche über
      const shrink = mode === "out" ? 1 - 0.5 * Math.max(0, (p - 0.55) / 0.45) : 1;
      const paths = new Map<string, Path2D>();
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const a = data[i + 3] / 255;
          if (a < 0.04) continue;
          const radius = (cell / 2) * Math.sqrt(a) * 1.1 * shrink;
          if (radius < 0.3) continue;
          const key = `rgb(${data[i] & 0xf0},${data[i + 1] & 0xf0},${data[i + 2] & 0xf0})`;
          let path = paths.get(key);
          if (!path) paths.set(key, (path = new Path2D()));
          const cx = (x + 0.5) * cell;
          const cy = (y + 0.5) * cell;
          path.moveTo(cx + radius, cy);
          path.arc(cx, cy, radius, 0, Math.PI * 2);
        }
      }
      paths.forEach((path, color) => {
        ctx.fillStyle = color;
        ctx.fill(path);
      });
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      paintSource();
      request();
    };

    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      resize();
      window.addEventListener("scroll", request, { passive: true });
      window.addEventListener("resize", resize);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", resize);
      contentEl.style.opacity = "";
    };
  }, [mode]);

  return (
    <div ref={wrap} className={`relative ${className}`}>
      <div ref={content}>{children}</div>
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0"
        style={{ visibility: "hidden" }}
      />
    </div>
  );
}
