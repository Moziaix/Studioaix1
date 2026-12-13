import { Reveal } from "../Reveal";

export function Hero() {
  return (
    <section id="top" data-hero className="pb-24 pt-10 md:pb-40 md:pt-16">
      <div data-hero-text className="container-page">
        <Reveal trigger="load">
          <p className="label">Studioaix · Studio von Moritz Aigner</p>
        </Reveal>

        <Reveal trigger="load" delay={0.1}>
          <p
            aria-hidden="true"
            className="-ml-[0.06em] mt-6 font-logo text-[clamp(140px,46vw,660px)] font-bold leading-[0.8] tracking-[-0.05em]"
          >
            aix<span className="text-sun">.</span>
          </p>
        </Reveal>

        <Reveal trigger="load" delay={0.25} className="mt-16 max-w-[34ch] md:ml-[45%] md:mt-24">
          <h1 className="font-sans text-xl leading-[1.6] tracking-normal md:text-[22px]">
            Ein Ort für Ideen und Projekte. Manche werden Bilder, manche bewegen sich, manche kann
            man anklicken.
          </h1>
          <p className="mt-8 text-pencil">
            Die Seite ist gerade im Aufbau und wächst nach und nach.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
