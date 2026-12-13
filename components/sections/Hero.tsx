import { Reveal } from "../Reveal";
import { WordSwitch, WORD_SWITCH_TEXT } from "../WordSwitch";

/** Inhalt des Startbereichs. Die Kamerafahrt drumherum steckt in ZoomScene.tsx. */
export function Hero() {
  return (
    <div id="top" className="container-page pt-10 md:pt-16">
      <Reveal trigger="load">
        <p className="font-mono text-[13px] tracking-[0.02em] text-[var(--muted)]">Studioaix · Studio von Moritz Aigner</p>
      </Reveal>

      <Reveal trigger="load" delay={0.1}>
        <p
          aria-hidden="true"
          className="-ml-[0.06em] mt-6 font-logo text-[clamp(140px,40vw,600px)] font-bold leading-[0.8] tracking-[-0.05em]"
        >
          aix
          <span data-zoom-dot className="text-[var(--dot)]">
            .
          </span>
        </p>
      </Reveal>

      <Reveal trigger="load" delay={0.25} className="mt-10 md:mt-14">
        <h1
          lang="en"
          className="text-[clamp(36px,6.4vw,92px)] font-semibold leading-[0.95] tracking-[-0.02em]"
        >
          <span className="sr-only">{WORD_SWITCH_TEXT}</span>
          <span aria-hidden="true" className="block">
            a creative studio for
          </span>
          <WordSwitch />
        </h1>
      </Reveal>
    </div>
  );
}

/** Überschrift am Ende der Kamerafahrt, direkt über dem Kontaktbereich */
export function ContactHeading() {
  return (
    <div className="container-page pb-10">
      <h2 className="text-[clamp(56px,9vw,128px)] font-semibold text-ink leading-[0.9] tracking-[-0.03em]">
        Schreib mir
        <span data-zoom-dot className="text-sun">
          .
        </span>
      </h2>
    </div>
  );
}
