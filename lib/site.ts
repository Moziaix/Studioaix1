// Zentrale Angaben zur Website. Hier pflegen, nicht in den Komponenten.

export const site = {
  name: "Studioaix",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://studioaix.at",
  title: "Studioaix · Websites für kleine Unternehmen",
  description:
    "Studioaix baut klare, schnelle Websites für kleine Unternehmen. Design, SEO und KI aus einer Hand. Einfach gestaltet. Klug gebaut.",
  email: "aigner.moritz@gmx.at",
  locale: "de_AT",
};

export const nav = [
  { label: "Leistungen", href: "/#leistungen" },
  { label: "Projekte", href: "/#projekte" },
  { label: "Journal", href: "/#journal" },
  { label: "Über", href: "/#ueber" },
  { label: "Kontakt", href: "/#kontakt" },
];
