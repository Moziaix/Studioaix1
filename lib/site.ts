// Zentrale Angaben zur Website. Hier pflegen, nicht in den Komponenten.

export const site = {
  name: "Studioaix",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://studioaix.at",
  title: "Studioaix · Studio von Moritz Aigner",
  description:
    "Studioaix ist das Studio von Moritz Aigner. Ein Ort für Ideen und Projekte, der nach und nach wächst.",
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

// Bereiche ein- oder ausblenden.
export const features = {
  /** Menüleiste im Header; vorerst aus, bis die Menüpunkte feststehen */
  nav: false,
};

// Menüpunkte. Für eine neue Unterseite hier einen Eintrag ergänzen und features.nav auf true setzen.
export const nav: { label: string; href: string }[] = [
  { label: "Kontakt", href: "/#kontakt" },
];
