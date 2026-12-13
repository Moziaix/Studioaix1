// Vorlage für eine neue Unterseite.
// Ordner mit "_" am Anfang sind in Next.js keine Routen, diese Datei ist also nicht erreichbar.
// So geht's: Ordner kopieren, z. B. nach app/kurzfilm/, umbenennen (ohne "_"), Texte ersetzen.
// Optional in lib/site.ts unter `nav` verlinken und features.nav auf true setzen.
import type { Metadata } from "next";
import Image from "next/image";
import { Page } from "@/components/Page";

export const metadata: Metadata = {
  title: "Titel der Seite",
  description: "Ein Satz, worum es auf der Seite geht.",
};

export default function Vorlage() {
  return (
    <Page title="Titel der Seite" note="Dezember 2026">
      <p>Ein paar Sätze dazu.</p>

      {/* Foto mit weißem Rand: Datei nach public/bilder/ legen und Pfad anpassen */}
      <figure className="photo">
        <Image src="/bilder/beispiel.jpg" alt="Was auf dem Bild zu sehen ist" width={1600} height={1067} />
        <figcaption>Bildunterschrift als Notiz</figcaption>
      </figure>
    </Page>
  );
}
