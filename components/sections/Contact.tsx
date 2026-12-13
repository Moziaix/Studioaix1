import { ContactForm } from "../ContactForm";
import { site } from "@/lib/site";
import { Reveal } from "../Reveal";

export function Contact() {
  return (
    <section id="kontakt" className="scroll-mt-24">
      <Reveal className="container-page grid gap-16 pb-32 pt-6 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="max-w-[34ch]">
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
