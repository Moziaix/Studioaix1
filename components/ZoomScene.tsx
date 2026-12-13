"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ZoomSceneProps = {
  /** Inhalt am Anfang (Startbereich mit „aix.“) */
  start: ReactNode;
  /** Inhalt am Ende (z. B. „Schreib mir.“), sitzt unten im Bild */
  end: ReactNode;
};

/** Größe der Rasterpunkte auf dem Bildschirm (CSS-Pixel): ganz am Anfang/Ende und bei maximalem Zoom */
const CELL_MIN = 3;
const CELL_MAX = 64;
/** Nachgleiten: Zeitkonstante in ms (größer = weicher, aber träger) */
const SMOOTH_MS = 110;

/** Pixel gehört zum gelben Punkt (gleiche Farbe, kaum transparent) – nicht zu Nachbarbuchstaben */
const isDot = (px: Uint8ClampedArray, k: number, [r, g, b]: number[]) =>
  px[k + 3] > 200 && Math.abs(px[k] - r) + Math.abs(px[k + 1] - g) + Math.abs(px[k + 2] - b) < 60;

/**
 * Durchgehende Kamerafahrt beim Scrollen:
 * 1. „aix.“ wird zum Halftone-Bild, die Kamera zoomt in den gelben Punkt hinein,
 *    bis nur noch große Punkte zu sehen sind.
 * 2. Im Punkt von „Schreib mir.“ geht es weiter: die Kamera zoomt wieder heraus,
 *    die Punkte werden feiner, bis die Schrift wieder klar ist.
 * Der Bereich bleibt beim Scrollen stehen (sticky), das Canvas zeichnet nur bei Bewegung neu.
 * Bei „Bewegung reduzieren“ wird ohne Animation vom Anfang zum Ende gewechselt.
 */
export function ZoomScene({ start, end }: ZoomSceneProps) {
  const scene = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const startLayer = useRef<HTMLDivElement>(null);
  const endLayer = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const sceneEl = scene.current!;
    const stageEl = stage.current!;
    const layers = [startLayer.current!, endLayer.current!];
    const out = canvas.current!;
    const ctx = out.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // je Ebene: Quellbild, Zoom-Mittelpunkt (gelber Punkt) und maximaler Zoom
    const sources = layers.map(() => ({
      canvas: document.createElement("canvas"),
      ax: 0,
      ay: 0,
      maxScale: 1,
      painted: false,
    }));
    const tiny = document.createElement("canvas");
    const tctx = tiny.getContext("2d", { willReadFrequently: true })!;

    let w = 0;
    let h = 0;
    let frame = 0;
    let lastT = -1;
    let smooth = -1; // geglätteter Fortschritt, gleitet dem Scrollen weich nach
    let lastTime = 0;
    let visible = true;
    const loadedAt = performance.now();

    const paint = (i: number) => {
      const src = sources[i];
      const box = stageEl.getBoundingClientRect();
      src.canvas.width = Math.ceil(w);
      src.canvas.height = Math.ceil(h);
      const sctx = src.canvas.getContext("2d")!;
      sctx.clearRect(0, 0, w, h);
      const walker = document.createTreeWalker(layers[i], NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      let dot: DOMRect | null = null;
      let dotColor = [0, 0, 0];
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (node.parentElement!.closest(".sr-only")) continue; // nur für Screenreader, unsichtbar
        const text = node.textContent ?? "";
        const style = getComputedStyle(node.parentElement!);
        sctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        sctx.fillStyle = style.color;
        const ascent = sctx.measureText("Hg").fontBoundingBoxAscent;
        for (let c = 0; c < text.length; c++) {
          if (!text[c].trim()) continue;
          range.setStart(node, c);
          range.setEnd(node, c + 1);
          const r = range.getClientRects()[0];
          if (!r) continue;
          sctx.fillText(text[c], r.left - box.left, r.top - box.top + ascent);
          // der gelbe Punkt ist das Ziel der Kamera
          if (node.parentElement!.hasAttribute("data-zoom-dot")) {
            dot = r;
            dotColor = (style.color.match(/\d+/g) ?? []).slice(0, 3).map(Number);
          }
        }
      }
      src.ax = w / 2;
      src.ay = h / 2;
      src.maxScale = 12;
      if (dot) {
        // echte Mitte und Größe des gelben Punkts aus den Pixeln bestimmen
        const bx = Math.max(0, Math.floor(dot.left - box.left));
        const by = Math.max(0, Math.floor(dot.top - box.top));
        const bw = Math.max(1, Math.min(Math.ceil(dot.width), src.canvas.width - bx));
        const bh = Math.max(1, Math.min(Math.ceil(dot.height), src.canvas.height - by));
        const px = sctx.getImageData(bx, by, bw, bh).data;
        let n = 0;
        let sx = 0;
        let sy = 0;
        for (let y = 0; y < bh; y++)
          for (let x = 0; x < bw; x++)
            if (isDot(px, (y * bw + x) * 4, dotColor)) {
              n++;
              sx += x;
              sy += y;
            }
        if (n > 0) {
          const radius = Math.sqrt(n / Math.PI);
          src.ax = bx + sx / n + 0.5;
          src.ay = by + sy / n + 0.5;
          // am Ende deckt der Punkt den ganzen Bildschirm ab
          src.maxScale = Math.max((Math.hypot(w, h) / 2 / radius) * 1.35, 4);
        }
      }
      src.painted = true;
    };

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      // Handy: Adressleiste löst resize aus, die Bühne (svh) bleibt gleich → nichts tun
      if (w === stageEl.clientWidth && h === stageEl.clientHeight && out.width === Math.ceil(w * dpr)) return;
      w = stageEl.clientWidth;
      h = stageEl.clientHeight;
      out.width = Math.ceil(w * dpr);
      out.height = Math.ceil(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sources.forEach((s) => (s.painted = false));
      lastT = -1;
    };

    const show = (which: number) => {
      layers.forEach((l, i) => (l.style.opacity = i === which ? "1" : "0"));
      out.style.visibility = which === -1 ? "visible" : "hidden";
    };

    const html = document.documentElement;
    const toggle = (key: "heroMoving" | "heroEnd", on: boolean) => {
      if (on && html.dataset[key] === undefined) html.dataset[key] = "";
      if (!on && html.dataset[key] !== undefined) delete html.dataset[key];
    };
    // neues Wort / neue Farbe oben → Quellbild beim nächsten Zoom neu erfassen
    const onHeroChange = () => {
      if (html.dataset.heroMoving === undefined) sources[0].painted = false;
    };
    window.addEventListener("hero:change", onHeroChange);

    const draw = (now: number) => {
      frame = 0;
      const rect = sceneEl.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const target = Math.min(1, Math.max(0, -rect.top / Math.max(travel, 1)));

      if (reduce) {
        toggle("heroMoving", target > 0.004);
        toggle("heroEnd", target >= 0.5);
        return show(target < 0.5 ? 0 : 1);
      }

      // weiches Nachgleiten (zeitbasiert, gleich schnell bei 60 und 120 Hz)
      const dt = Math.min(64, lastTime ? now - lastTime : 16);
      lastTime = now;
      if (smooth < 0 || !visible) smooth = target;
      else smooth += (target - smooth) * (1 - Math.exp(-dt / SMOOTH_MS));
      if (Math.abs(target - smooth) < 0.0004) smooth = target;
      else frame = requestAnimationFrame(draw); // weitergleiten, bis das Ziel erreicht ist
      if (smooth === target) lastTime = 0;

      const t = smooth;
      // Seite meldet: Kamerafahrt läuft (Wortwechsel pausiert) / zweite Hälfte (wieder weiß)
      toggle("heroMoving", target > 0.004 || t > 0.004);
      toggle("heroEnd", t >= 0.5);
      if (Math.abs(t - lastT) < 0.0002) return;
      lastT = t;

      // Phase: 0 → 0.5 hinein in „aix.“, 0.5 → 1 heraus aus „Schreib mir.“
      const i = t < 0.5 ? 0 : 1;
      const u = i === 0 ? t / 0.5 : (1 - t) / 0.5; // 0 = klar, 1 = maximal gezoomt
      if (u < 0.02) {
        // kurz nach dem Laden läuft noch die Einblend-Animation → später neu erfassen
        if (i === 0 && performance.now() - loadedAt < 2500) sources[0].painted = false;
        return show(i);
      }
      const src = sources[i];
      if (!src.painted) paint(i);
      show(-1);

      const e = u * u * (3 - 2 * u); // weich beschleunigen und abbremsen
      const scale = Math.pow(src.maxScale, e);
      const cellScreen = CELL_MIN + (CELL_MAX - CELL_MIN) * Math.pow(u, 0.8);
      const cell = cellScreen / scale; // Rasterweite im Quellbild

      // der Punkt wandert beim Hineinzoomen in die Bildmitte
      const px = src.ax + (w / 2 - src.ax) * e;
      const py = src.ay + (h / 2 - src.ay) * e;
      // sichtbarer Ausschnitt im Quellbild
      const x0 = src.ax - px / scale;
      const y0 = src.ay - py / scale;
      const gx0 = Math.floor(x0 / cell);
      const gy0 = Math.floor(y0 / cell);
      const cols = Math.ceil(w / scale / cell) + 2;
      const rows = Math.ceil(h / scale / cell) + 2;
      tiny.width = cols;
      tiny.height = rows;
      tctx.imageSmoothingEnabled = true;
      tctx.imageSmoothingQuality = "high";
      tctx.clearRect(0, 0, cols, rows);
      tctx.drawImage(src.canvas, gx0 * cell, gy0 * cell, cols * cell, rows * cell, 0, 0, cols, rows);
      const data = tctx.getImageData(0, 0, cols, rows).data;

      ctx.clearRect(0, 0, w, h);
      const paths = new Map<string, Path2D>();
      const maxR = (cellScreen / 2) * 1.12;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const k = (y * cols + x) * 4;
          const a = data[k + 3] / 255;
          if (a < 0.04) continue;
          const r = maxR * Math.sqrt(a);
          if (r < 0.3) continue;
          const sx = px + ((gx0 + x + 0.5) * cell - src.ax) * scale;
          const sy = py + ((gy0 + y + 0.5) * cell - src.ay) * scale;
          if (sx < -r || sy < -r || sx > w + r || sy > h + r) continue;
          const key = `rgb(${data[k] & 0xf0},${data[k + 1] & 0xf0},${data[k + 2] & 0xf0})`;
          let path = paths.get(key);
          if (!path) paths.set(key, (path = new Path2D()));
          path.moveTo(sx + r, sy);
          path.arc(sx, sy, r, 0, Math.PI * 2);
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
      size();
      request();
    };

    // nur arbeiten, solange die Szene im Bild ist
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) request();
    });
    io.observe(sceneEl);
    const onScroll = () => visible && request();

    let cancelled = false;
    let idle = 0;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      resize();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", resize);
      // Quellbilder vorbereiten, wenn der Browser Zeit hat (kein Ruckler beim ersten Zoom)
      idle = window.setTimeout(() => {
        sources.forEach((s, i) => !s.painted && paint(i));
      }, 2600);
    });
    return () => {
      cancelled = true;
      clearTimeout(idle);
      io.disconnect();
      window.removeEventListener("hero:change", onHeroChange);
      toggle("heroMoving", false);
      toggle("heroEnd", false);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section ref={scene} data-hero className="relative h-[320svh]">
      <div ref={stage} className="sticky top-0 h-svh overflow-hidden">
        <div ref={startLayer}>{start}</div>
        <div ref={endLayer} className="absolute inset-x-0 bottom-0" style={{ opacity: 0 }}>
          {end}
        </div>
        <canvas
          ref={canvas}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ visibility: "hidden" }}
        />
      </div>
    </section>
  );
}
