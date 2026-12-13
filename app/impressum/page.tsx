import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { legal, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum und Offenlegung von Studioaix nach § 5 ECG und § 25 MedienG.",
  alternates: { canonical: "/impressum" },
};

export default function Impressum() {
  return (
    <LegalPage title="Impressum">
      <p>Informationen nach § 5 E-Commerce-Gesetz (ECG), § 63 Gewerbeordnung (GewO) und Offenlegung nach § 25 Mediengesetz (MedienG).</p>

      <h2>Medieninhaber und Diensteanbieter</h2>
      <p>
        Studioaix
        <br />
        {legal.owner}
        <br />
        {legal.street}
        <br />
        {legal.city}, {legal.country}
      </p>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>

      <h2>Unternehmensangaben</h2>
      <ul>
        <li>Rechtsform: {legal.legalForm}</li>
        <li>Unternehmensgegenstand: {legal.business}</li>
        <li>UID-Nummer: {legal.uid}</li>
        <li>Mitglied der: {legal.chamber}</li>
        <li>Gewerbebehörde: {legal.authority}</li>
        <li>Anwendbare Rechtsvorschriften: {legal.tradeLaw}</li>
      </ul>

      <h2>Offenlegung nach § 25 MedienG</h2>
      <p>
        Medieninhaber: {legal.owner}, {legal.city}. Grundlegende Richtung: Information über die
        Leistungen von Studioaix (Webdesign, Branding, SEO, KI-Workflows) sowie Einblicke in
        eigene kreative Projekte.
      </p>

      <h2>Haftung für Inhalte und Links</h2>
      <p>
        Die Inhalte dieser Website werden mit Sorgfalt erstellt. Für Richtigkeit, Vollständigkeit
        und Aktualität kann trotzdem keine Gewähr übernommen werden. Für Inhalte externer Links
        sind ausschließlich deren Betreiber verantwortlich. Sollten rechtswidrige Inhalte bekannt
        werden, wird der Link umgehend entfernt.
      </p>

      <h2>Urheberrecht</h2>
      <p>
        Texte, Gestaltung und Logo dieser Website sind urheberrechtlich geschützt. Eine Verwendung
        ist nur mit vorheriger Zustimmung erlaubt.
      </p>
    </LegalPage>
  );
}
