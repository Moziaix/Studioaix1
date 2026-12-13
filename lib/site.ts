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

// Angaben für Impressum und Datenschutz. Platzhalter in [eckigen Klammern] ersetzen.
export const legal = {
  owner: "Moritz Aigner",
  street: "[Straße Hausnummer]",
  city: "[PLZ Ort]",
  country: "Österreich",
  legalForm: "Einzelunternehmen",
  business: "[Unternehmensgegenstand, z. B. Webdesign und Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik]",
  uid: "[ATU12345678 oder: nicht vorhanden]",
  chamber: "[z. B. Wirtschaftskammer Steiermark, Fachgruppe UBIT]",
  authority: "[Gewerbebehörde, z. B. Bezirkshauptmannschaft …]",
  tradeLaw: "Gewerbeordnung (GewO), abrufbar unter www.ris.bka.gv.at",
  lastUpdated: "Dezember 2026",
};

// Ziel des Buttons "Meine Website analysieren".
// Später auf das eigene Analyse-System umstellen (z. B. "https://analyse.studioaix.at").
export const analyzeHref = "/analyse";

// Bereiche ein- oder ausblenden. Projekte auf true setzen, sobald es welche gibt.
export const features = {
  projects: false,
  /** Menüleiste im Header; vorerst aus, bis die Menüpunkte feststehen */
  nav: false,
};

export const nav = [
  { label: "Leistungen", href: "/#leistungen" },
  ...(features.projects ? [{ label: "Projekte", href: "/#projekte" }] : []),
  { label: "Journal", href: "/#journal" },
  { label: "Über", href: "/#ueber" },
  { label: "Kontakt", href: "/#kontakt" },
];
