import { Reveal } from "../Reveal";

/** Inhalt des Startbereichs. Die Kamerafahrt drumherum steckt in ZoomScene.tsx. */
export function Hero() {
  return (
    <div id="top" className="container-page pt-10 md:pt-16">
      <Reveal trigger="load">
        <p className="label">Studioaix · Studio von Moritz Aigner</p>
      </Reveal>

      <Reveal trigger="load" delay={0.1}>
        <p
          aria-hidden="true"
          className="-ml-[0.06em] mt-6 font-logo text-[clamp(140px,40vw,600px)] font-bold leading-[0.8] tracking-[-0.05em]"
        >
          aix
          <span data-zoom-dot className="text-sun">
            .
          </span>
        </p>
      </Reveal>

      <Reveal trigger="load" delay={0.25} className="mt-16 max-w-[34ch] md:ml-[45%] md:mt-20">
        <h1 lang="en" className="font-sans text-xl leading-[1.6] tracking-normal md:text-[22px]">
          Build your brand identity<span className="text-sun">.</span>
        </h1>
      </Reveal>
    </div>
  );
}

/** Überschrift am Ende der Kamerafahrt, direkt über dem Kontaktbereich */
export function ContactHeading() {
  return (
    <div className="container-page pb-10">
      <h2 className="text-[clamp(56px,9vw,128px)] font-semibold leading-[0.9] tracking-[-0.03em]">
        Schreib mir
        <span data-zoom-dot className="text-sun">
          .
        </span>
      </h2>
    </div>
  );
}
