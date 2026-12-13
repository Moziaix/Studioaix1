# Studioaix

Website von Studioaix: klare, schnelle Websites für kleine Unternehmen.
*Einfach gestaltet. Klug gebaut.*

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS v4 (Farben und Schriften aus dem Branding in `app/globals.css`)
- Schriften: Instrument Sans + JetBrains Mono über `next/font`

## Loslegen

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Produktions-Build
```

Die Domain für Canonical-URL, Sitemap und Open Graph steht in `NEXT_PUBLIC_SITE_URL`
(siehe `.env.example`, Standard: `https://studioaix.de`).

## Wo was liegt

| Pfad | Inhalt |
|---|---|
| `lib/site.ts` | Name, Beschreibung, E-Mail, Navigation |
| `lib/content.ts` | Texte der Startseite: Leistungen, Projekte, Arbeitsweise, Journal |
| `components/sections/` | Ein Abschnitt pro Datei (Hero, Leistungen, Projekte, …) |
| `components/Section.tsx` | Gemeinsamer Rahmen aller Abschnitte |
| `app/` | Seiten, SEO (`sitemap.ts`, `robots.ts`), Favicon, Open-Graph-Bild |
| `public/logo/` | Logo-Dateien als SVG |

## Animationen später (Framer Motion)

Jeder Abschnitt nutzt `components/Section.tsx`. Dort lässt sich später zentral eine
Einblendung ergänzen, zum Beispiel:

```bash
npm install motion
```

```tsx
"use client";
import { motion } from "motion/react";
// <section> durch <motion.section initial={{ opacity: 0, y: 24 }}
//   whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}> ersetzen
```
