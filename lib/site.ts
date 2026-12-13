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
  owner: "[Vor- und Nachname]",
  street: "[Straße Hausnummer]",
  city: "[PLZ Ort]",
  country: "Österreich",
  legalForm: "[z. B. Einzelunternehmen]",
  business: "[Unternehmensgegenstand, z. B. Webdesign und Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik]",
  uid: "[ATU12345678 oder: nicht vorhanden]",
  chamber: "[z. B. Wirtschaftskammer Steiermark, Fachgruppe UBIT]",
  authority: "[Gewerbebehörde, z. B. Bezirkshauptmannschaft …]",
  tradeLaw: "Gewerbeordnung (GewO), abrufbar unter www.ris.bka.gv.at",
  lastUpdated: "Dezember 2026",
};

export const nav = [
  { label: "Leistungen", href: "/#leistungen" },
  { label: "Projekte", href: "/#projekte" },
  { label: "Journal", href: "/#journal" },
  { label: "Über", href: "/#ueber" },
  { label: "Kontakt", href: "/#kontakt" },
];
