// Inhalte der Startseite. Texte hier ändern, das Layout bleibt gleich.

export const services = [
  {
    title: "Websites",
    text: "Schlank, schnell, mobil. Von der Idee bis zum Livegang.",
  },
  {
    title: "Branding",
    text: "Logo, Farben, Schrift. Ein klares Fundament für deinen Auftritt.",
  },
  {
    title: "SEO",
    text: "Damit dich deine Kunden bei Google auch finden.",
  },
  {
    title: "KI-Workflows",
    text: "Texte, Bilder, Abläufe: KI dort, wo sie dir Zeit spart.",
  },
];

export type Project = {
  name: string;
  category: string;
  tone: "night" | "mist" | "blue";
  href: string;
};

// Platzhalter, bis echte Projekte da sind
export const projects: Project[] = [
  { name: "[Projektname]", category: "Website · Kunde", tone: "night", href: "/#projekte" },
  { name: "[Projektname]", category: "Branding · Kunde", tone: "mist", href: "/#projekte" },
  { name: "[Projektname]", category: "Eigenes Projekt · KI & Design", tone: "blue", href: "/#projekte" },
];

export const steps = [
  {
    title: "Zuhören",
    text: "Wir lernen dich und dein Business kennen. Was macht dich aus, was brauchst du wirklich?",
  },
  {
    title: "Gestalten",
    text: "Mit Ideen statt Vorlagen. Es entsteht ein Auftritt, der nach dir aussieht.",
  },
  {
    title: "Bauen",
    text: "Schnell, sauber und gut auffindbar. Und auch danach sind wir für dich da.",
  },
];

// Platzhalter, bis das Journal live ist
export const posts = [
  { title: "Was eine kleine Website wirklich braucht", tag: "Design", href: "/#journal" },
  { title: "Lokales SEO in fünf einfachen Schritten", tag: "SEO", href: "/#journal" },
  { title: "Wie ich KI im kreativen Alltag nutze", tag: "KI", href: "/#journal" },
];
