import Link from "next/link";
import { Button } from "../Button";
import { Reveal } from "../Reveal";
import { analyzeHref, features } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="top"
      data-hero
      className="flex min-h-[75svh] items-start"
    >
      <div data-hero-text className="container-page pb-32 pt-24 md:pt-32">
        <Reveal trigger="load">
          <h1 className="text-[clamp(48px,7vw,96px)] font-semibold leading-[1.02] tracking-[-0.03em]">
            Einfach gestaltet.
            <br />
            Klug gebaut<span className="text-yellow">.</span>
          </h1>
        </Reveal>
        <Reveal trigger="load" delay={0.15}>
          <p className="mt-8 max-w-[40ch] text-xl text-body">
            Wir bauen klare, schnelle Websites für kleine Unternehmen. Schön,
            auffindbar und ohne Schnickschnack.
          </p>
        </Reveal>
        <Reveal
          trigger="load"
          delay={0.3}
          className="mt-12 flex flex-wrap items-center gap-6"
        >
          <Button href="/#kontakt">Erstgespräch anfragen</Button>
          <Button href={analyzeHref} variant="outline">
            Meine Website analysieren
          </Button>
          {features.projects && (
            <Link
              href="/#projekte"
              className="text-base underline underline-offset-4"
            >
              Projekte ansehen
            </Link>
          )}
        </Reveal>
      </div>
    </section>
  );
}
