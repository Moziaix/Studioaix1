import { steps } from "@/lib/content";

export function Process() {
  return (
    <section id="ueber" className="scroll-mt-24 border-t border-ice">
      <div className="container-page py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-end">
          <h2 className="max-w-[16ch] text-[clamp(40px,5vw,64px)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Mit Kreativität und Persönlichkeit ans Ziel<span className="text-yellow">.</span>
          </h2>
          <p className="max-w-[40ch] text-xl text-white/85">
            Keine Website von der Stange. Wir hören genau hin, bringen eigene Ideen ein und bauen
            etwas, das zu dir passt. Persönlich, direkt und ohne Umwege.
          </p>
        </div>

        <ol className="mt-24 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-6">
          {steps.map((step) => (
            <li key={step.title} className="border-t border-white/40 pt-6">
              <h3 className="text-2xl font-semibold">
                {step.title}
                <span className="text-yellow">.</span>
              </h3>
              <p className="mt-2 text-base text-white/85">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
