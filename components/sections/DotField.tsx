"use client";

import { useEffect, useRef } from "react";

const CELL = 34; // Rasterabstand in CSS-Pixeln

/**
 * Zwischenraum aus großen Rasterpunkten zwischen Startbereich und Kontakt.
 * Die Punkte wachsen beim Hineinscrollen und werden zum Kontakt hin wieder kleiner,
 * in der Mitte sitzt der gelbe Punkt aus dem Logo.
 * Bei "Bewegung reduzieren" bleibt ein ruhiges, festes Punktebild.
 */
export function DotField() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = section.current!;
    const out = canvas.current!;
    const ctx = out.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let w = 0;
    let h = 0;
    let lastP = -1;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = out.clientWidth;
      h = out.clientHeight;
      out.width = Math.ceil(w * dpr);
      out.height = Math.ceil(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastP = -1;
    };

    const draw = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 = Abschnitt kommt unten rein, 1 = Abschnitt ist oben raus
      const p = reduce ? 0.5 : Math.min(1, Math.max(0, (vh - rect.top) / (rect.height + vh)));
      if (Math.abs(p - lastP) < 0.002) return;
      lastP = p;

      // Hüllkurve: wächst bis zur Mitte, schrumpft danach wieder
      const env = 0.35 + 0.65 * Math.sin(Math.PI * p);
      const cols = Math.ceil(w / CELL) + 1;
      const rows = Math.ceil(h / CELL) + 1;
      const ox = (w - (cols - 1) * CELL) / 2;
      const oy = (h - (rows - 1) * CELL) / 2;
      const cx = w / 2;
      const cy = h / 2;
      const maxD = Math.hypot(cx, cy);
      const drift = (p - 0.5) * 0.6; // Welle wandert leicht mit

      ctx.clearRect(0, 0, w, h);
      const ink = new Path2D();
      const sun = new Path2D();
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const px = ox + x * CELL + (y % 2 ? CELL / 2 : 0);
          const py = oy + y * CELL;
          const d = Math.hypot(px - cx, py - cy) / maxD;
          const wave = 0.5 + 0.5 * Math.cos((d + drift) * Math.PI * 1.6);
          const r = (CELL / 2) * env * (0.25 + 0.75 * wave) * 0.95;
          if (r < 0.4) continue;
          const path = d < 0.12 ? sun : ink;
          path.moveTo(px + r, py);
          path.arc(px, py, r, 0, Math.PI * 2);
        }
      }
      ctx.fillStyle = "#111111";
      ctx.fill(ink);
      ctx.fillStyle = "#F5B800";
      ctx.fill(sun);
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      size();
      request();
    };

    resize();
    if (!reduce) window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section ref={section} aria-hidden="true" className="h-[120svh]">
      <canvas ref={canvas} className="sticky top-0 block h-svh w-full [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]" />
    </section>
  );
}
