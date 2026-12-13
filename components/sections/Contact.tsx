import { ContactForm } from "../ContactForm";
import { site } from "@/lib/site";
import { Reveal } from "../Reveal";

export function Contact() {
  return (
    <section id="kontakt" className="scroll-mt-24">
      <Reveal className="container-page grid gap-16 py-32 lg:grid-cols-2">
        <div>
          <h2 className="max-w-[16ch] text-[clamp(40px,6vw,72px)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Lass uns über deine Website reden<span className="text-yellow">.</span>
          </h2>
          <p className="mt-8 max-w-[36ch] text-night-soft">
            Erzähl mir kurz, was du vorhast. Oder
            schreib direkt an{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-white underline underline-offset-4 hover:text-yellow"
            >
              {site.email}
            </a>
            .
          </p>
        </div>
        <ContactForm />
      </Reveal>
    </section>
  );
}
