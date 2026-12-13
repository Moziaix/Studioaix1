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
(siehe `.env.example`, Standard: `https://studioaix.at`).

## Wo was liegt

| Pfad | Inhalt |
|---|---|
| `lib/site.ts` | Name, Beschreibung, E-Mail, Navigation, Impressum-Angaben, Bereiche ein/aus (`features.projects`) |
| `lib/content.ts` | Texte der Startseite: Leistungen, Projekte, Arbeitsweise, Journal |
| `components/sections/` | Ein Abschnitt pro Datei (Hero, Leistungen, Projekte, …) |
| `components/Section.tsx` | Gemeinsamer Rahmen aller Abschnitte |
| `app/` | Seiten, SEO (`sitemap.ts`, `robots.ts`), Favicon, Open-Graph-Bild |
| `public/logo/` | Logo-Dateien als SVG |

## Kontaktformular

Das Formular (`components/ContactForm.tsx`) schickt Nachrichten über eine Server Action
(`app/actions/contact.ts`) mit [Resend](https://resend.com) an die Kontakt-E-Mail.

1. Bei Resend mit der Kontakt-E-Mail registrieren und unter *API Keys* einen Schlüssel erstellen.
2. In Vercel unter *Settings → Environment Variables* `RESEND_API_KEY` eintragen und neu deployen.
3. Optional später: Domain `studioaix.at` in Resend verifizieren und `CONTACT_FROM`
   (z. B. `Studioaix <kontakt@studioaix.at>`) setzen. Ohne eigene Domain sendet Resend von
   `onboarding@resend.dev`, das geht nur an die E-Mail des Resend-Kontos.

Lokal: `.env.local` mit `RESEND_API_KEY=…` anlegen.

## Button „Meine Website analysieren“

Der Button im Hero zeigt auf `analyzeHref` in `lib/site.ts` (derzeit `/analyse`, eine Seite mit
Formular für die Website-Adresse). Sobald das eigene Analyse-System fertig ist, nur diesen Wert
ändern.

## Animationen (Motion)

Animationen laufen über [Motion](https://motion.dev) (früher Framer Motion), zentral in
`components/Reveal.tsx`: Inhalte blenden sanft von unten ein, im Hero direkt beim Laden,
sonst beim Hineinscrollen. `components/Section.tsx` nutzt das für jeden Abschnitt automatisch.
Ist „Bewegung reduzieren“ im System aktiv, erscheint alles sofort ohne Animation.

```tsx
<Reveal delay={0.2}>…</Reveal>          // beim Scrollen
<Reveal trigger="load">…</Reveal>       // direkt beim Laden
```

## Deployment (Vercel)

Vercel erkennt Next.js automatisch, es ist keine eigene Konfiguration nötig.

1. Auf [vercel.com/new](https://vercel.com/new) das Repo `Studioaix1` importieren und „Deploy“ klicken.
2. Unter *Settings → Domains* `studioaix.at` und `www.studioaix.at` hinzufügen.
3. Die DNS-Einträge, die Vercel anzeigt, beim Domain-Anbieter eintragen.
4. Optional unter *Settings → Environment Variables* `NEXT_PUBLIC_SITE_URL` setzen (Standard ist bereits `https://studioaix.at`).

### Scroll-Effekte

`components/ScrollEffects.tsx` nutzt `animate` und `scroll` aus `motion`: gelber Fortschrittsbalken oben und Ausblenden des Hero-Texts beim Scrollen. Die Elemente werden über `data-scroll-progress`, `data-hero` und `data-hero-text` gefunden. Bei „Bewegung reduzieren“ ist alles aus.

### Neue Unterseite anlegen (Notizbuch-Look)

1. Ordner `app/_vorlage/` kopieren, z. B. nach `app/mein-projekt/` (ohne `_`, sonst ist es keine Route).
2. Titel, Notiz und Text in `page.tsx` ersetzen. Fotos nach `public/bilder/` legen; die Klasse `photo` gibt den weißen Rand mit Bildunterschrift.
3. Optional in `lib/site.ts` unter `nav` verlinken und `features.nav` auf `true` setzen.

### Privater Bereich (/privat)

Langes Drücken (0,8 s) auf den gelben Punkt im Logo oben öffnet `/privat/login`. Nach dem Login landet man auf `/privat`.

In Vercel unter Settings → Environment Variables setzen (für Production und Preview):

| Variable | Inhalt |
| --- | --- |
| `PRIVATE_USER` | Benutzername |
| `PRIVATE_PASSWORD` | Passwort |
| `PRIVATE_SECRET` | Zufallswert, mind. 32 Zeichen (z. B. `openssl rand -hex 32`) |

Danach neu deployen. Ohne diese Variablen zeigt der Login „noch nicht eingerichtet“. Neue geschützte Seiten unter `app/privat/` rufen am Anfang `await requireSession()` aus `lib/auth.ts` auf.
