import { Halftone } from "../Halftone";
import { Reveal } from "../Reveal";

export function Hero() {
  return (
    <section id="top" data-hero className="pb-24 pt-10 md:pb-40 md:pt-16">
      <div data-hero-text className="container-page">
        <Reveal trigger="load">
          <p className="label">Studioaix · Studio von Moritz Aigner</p>
        </Reveal>

        <Reveal trigger="load" delay={0.1}>
          <Halftone>
            <p
              aria-hidden="true"
              className="-ml-[0.06em] mt-6 font-logo text-[clamp(140px,46vw,660px)] font-bold leading-[0.8] tracking-[-0.05em]"
            >
              aix<span className="text-sun">.</span>
            </p>
          </Halftone>
        </Reveal>

        <Reveal
          trigger="load"
          delay={0.25}
          className="mt-16 max-w-[34ch] md:ml-[45%] md:mt-24"
        >
          <Halftone>
            <h1
              lang="en"
              className="font-sans text-xl leading-[1.6] tracking-normal md:text-[22px]"
            >
              Build your brand identity<span className="text-sun">.</span>
            </h1>
          </Halftone>
        </Reveal>
      </div>
    </section>
  );
}
