import Image from "next/image";
import Link from "next/link";
import heroImage from "@/public/images/hero-surfer.jpg";
import { Button } from "../Button";
import { Reveal } from "../Reveal";
import { analyzeHref, features } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="top"
      data-hero
      className="relative isolate flex min-h-[88svh] items-start overflow-hidden"
    >
      {/* Titelbild in Blau getönt (Duotone), die Sonne als gelber Punkt */}
      <div
        data-hero-media
        className="absolute inset-0 -z-20 will-change-transform"
      >
        <Image
          src={heroImage}
          alt="Zwei Surfer gehen bei Sonnenuntergang am Strand entlang"
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-[50%_62%]"
        />
      </div>
      {/* Verlauf nach oben, damit die Überschrift gut lesbar bleibt */}
      {/* Weicher Übergang am unteren Rand in den nächsten Abschnitt */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-blue to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-blue via-blue/50 to-transparent md:bg-gradient-to-r md:from-blue/95 md:via-blue/40"
      />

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
