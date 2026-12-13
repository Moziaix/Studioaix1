import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { legal, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: "Datenschutzerklärung von Studioaix nach DSGVO und DSG.",
  alternates: { canonical: "/datenschutz" },
};

export default function Datenschutz() {
  return (
    <LegalPage title="Datenschutz">
      <p>
        Der Schutz deiner Daten ist mir wichtig. Diese Website sammelt so wenig wie möglich. Hier
        erfährst du, welche Daten verarbeitet werden und welche Rechte du hast. Grundlage sind die
        Datenschutz-Grundverordnung (DSGVO) und das österreichische Datenschutzgesetz (DSG).
      </p>

      <h2>Verantwortlich</h2>
      <p>
        {legal.owner}
        <br />
        {legal.street}, {legal.city}, {legal.country}
        <br />
        E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>

      <h2>Kurz gesagt</h2>
      <ul>
        <li>Keine Cookies.</li>
        <li>Kein Tracking, keine Analyse-Tools, keine Werbung.</li>
        <li>Schriften werden von dieser Website selbst geladen, nicht von Google.</li>
        <li>Daten fallen nur beim technischen Betrieb (Hosting) und an, wenn du mir schreibst.</li>
      </ul>

      <h2>Hosting</h2>
      <p>
        Diese Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA
        gehostet. Beim Aufruf der Seite verarbeitet Vercel technisch notwendige Daten, etwa deine
        IP-Adresse, Datum und Uhrzeit, die aufgerufene Seite, Browser und Betriebssystem. Diese
        Daten werden in Server-Logs gespeichert, um die Website sicher und stabil auszuliefern, und
        nach kurzer Zeit gelöscht.
      </p>
      <p>
        Rechtsgrundlage ist das berechtigte Interesse an einem sicheren und funktionierenden
        Betrieb (Art. 6 Abs. 1 lit. f DSGVO). Mit Vercel besteht ein Vertrag zur
        Auftragsverarbeitung (Art. 28 DSGVO). Vercel ist nach dem EU-US Data Privacy Framework
        zertifiziert, damit ist die Übermittlung in die USA durch einen Angemessenheitsbeschluss
        der EU-Kommission abgesichert (Art. 45 DSGVO). Mehr dazu in der{" "}
        <a href="https://vercel.com/legal/privacy-policy" rel="noopener noreferrer">
          Datenschutzerklärung von Vercel
        </a>
        .
      </p>

      <h2>Kontaktformular</h2>
      <p>
        Wenn du das Kontaktformular nutzt, werden dein Name, deine E-Mail-Adresse, deine Nachricht und
        gegebenenfalls die Adresse deiner Website an mich weitergeleitet. Für den Versand nutze ich den E-Mail-Dienst Resend
        (Plus Five Five, Inc., USA). Resend verarbeitet die Daten nur, um die Nachricht
        zuzustellen. Mit Resend besteht ein Vertrag zur Auftragsverarbeitung (Art. 28 DSGVO), und
        Resend ist nach dem EU-US Data Privacy Framework zertifiziert (Art. 45 DSGVO). Mehr dazu
        in der{" "}
        <a href="https://resend.com/legal/privacy-policy" rel="noopener noreferrer">
          Datenschutzerklärung von Resend
        </a>
        . Die weitere Verarbeitung erfolgt wie bei einer E-Mail, siehe unten.
      </p>

      <h2>Kontakt per E-Mail</h2>
      <p>
        Wenn du mir eine E-Mail oder eine Nachricht über das Formular schickst, verarbeite ich deine Angaben (Name, E-Mail-Adresse,
        Inhalt der Nachricht), um deine Anfrage zu beantworten. Rechtsgrundlage ist die Anbahnung
        oder Erfüllung eines Vertrags (Art. 6 Abs. 1 lit. b DSGVO) oder mein berechtigtes
        Interesse, Anfragen zu beantworten (Art. 6 Abs. 1 lit. f DSGVO). Die Daten werden gelöscht,
        sobald sie nicht mehr gebraucht werden, außer gesetzliche Aufbewahrungspflichten
        (etwa nach der Bundesabgabenordnung, 7 Jahre) stehen dem entgegen.
      </p>

      <h2>Deine Rechte</h2>
      <p>Du hast jederzeit das Recht auf:</p>
      <ul>
        <li>Auskunft über deine gespeicherten Daten (Art. 15 DSGVO)</li>
        <li>Berichtigung (Art. 16 DSGVO)</li>
        <li>Löschung (Art. 17 DSGVO)</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
        <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
      </ul>
      <p>
        Schreib dafür einfach an <a href={`mailto:${site.email}`}>{site.email}</a>. Wenn du
        glaubst, dass die Verarbeitung deiner Daten gegen das Datenschutzrecht verstößt, kannst
        du dich bei der Aufsichtsbehörde beschweren. In Österreich ist das die
        Datenschutzbehörde, Barichgasse 40–42, 1030 Wien,{" "}
        <a href="https://www.dsb.gv.at" rel="noopener noreferrer">
          www.dsb.gv.at
        </a>
        .
      </p>

      <p className="label pt-6">Stand: {legal.lastUpdated}</p>
    </LegalPage>
  );
}
