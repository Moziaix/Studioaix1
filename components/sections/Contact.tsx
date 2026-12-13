import { Button } from "../Button";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <section id="kontakt" className="scroll-mt-24 bg-night text-white">
      <div className="container-page py-32">
        <p className="mb-6 font-mono text-[13px] text-night-soft">04 / Kontakt</p>
        <h2 className="max-w-[16ch] text-[clamp(40px,6vw,72px)] font-semibold leading-[1.05] tracking-[-0.03em]">
          Lass uns über deine Website reden<span className="text-yellow">.</span>
        </h2>
        <div className="mt-12 flex flex-wrap items-center gap-6">
          <Button href={`mailto:${site.email}?subject=Erstgespräch`} variant="accent">
            Erstgespräch anfragen
          </Button>
          <a
            href={`mailto:${site.email}`}
            className="text-base text-white underline underline-offset-4 hover:text-yellow"
          >
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
