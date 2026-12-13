import { ContactForm } from "../ContactForm";
import { site } from "@/lib/site";
import { Reveal } from "../Reveal";
import { Halftone } from "../Halftone";

export function Contact() {
  return (
    <section id="kontakt" className="scroll-mt-24">
      <Reveal className="container-page grid gap-16 pb-32 pt-24 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Halftone mode="in">
            <h2 className="text-[clamp(56px,9vw,128px)] font-semibold leading-[0.9] tracking-[-0.03em]">
              Schreib mir<span className="text-sun">.</span>
            </h2>
          </Halftone>
          <p className="mt-10 max-w-[34ch]">
            Für eine Idee, eine Frage oder einfach ein Hallo. Direkt an{" "}
            <a href={`mailto:${site.email}`} className="marker underline-offset-4 hover:underline">
              {site.email}
            </a>{" "}
            oder über das Formular.
          </p>
        </div>
        <div className="lg:pt-6">
          <ContactForm />
        </div>
      </Reveal>
    </section>
  );
}
