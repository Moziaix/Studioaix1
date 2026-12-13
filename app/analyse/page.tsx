import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Website analysieren",
  description:
    "Schick mir deine Website-Adresse. Ich schaue mir Design, Ladezeit und Auffindbarkeit bei Google an und gebe dir ehrliches Feedback.",
  alternates: { canonical: "/analyse" },
};

// Platzhalter, bis das eigene Analyse-System fertig ist.
// Dann in lib/site.ts `analyzeHref` auf das neue Ziel setzen oder diese Seite ersetzen.
export default function Analyse() {
  return (
    <section className="bg-night text-white">
      <div className="container-page grid gap-16 py-32 lg:grid-cols-2">
        <div>
          <p className="mb-6 font-mono text-[13px] text-night-soft">Website-Analyse</p>
          <h1 className="max-w-[14ch] text-[clamp(40px,6vw,72px)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Wie gut ist deine Website<span className="text-yellow">?</span>
          </h1>
          <p className="mt-8 max-w-[38ch] text-night-soft">
            Schick mir deine Adresse. Ich schaue mir Design, Ladezeit und Auffindbarkeit bei Google
            an und sage dir ehrlich, was gut läuft und was du verbessern kannst.
          </p>
        </div>
        <ContactForm topic="analyse" />
      </div>
    </section>
  );
}
