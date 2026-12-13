import { Section } from "../Section";
import { steps } from "@/lib/content";

export function Process() {
  return (
    <Section id="ueber">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        <h2 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.02em]">Arbeitsweise</h2>
        <div>
          <p className="max-w-[26ch] text-[32px] font-semibold leading-[1.3] tracking-[-0.01em]">
            Weniger, aber besser. Wir lassen weg, was nicht wirkt, und bauen nur, was dich
            weiterbringt.
          </p>
          <ol className="mt-12 grid grid-cols-1 gap-6 text-base sm:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="border-t border-night pt-4">
                <strong className="font-semibold">
                  {i + 1}. {step.title}
                </strong>
                <br />
                <span className="text-body">{step.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
