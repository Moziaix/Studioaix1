import { Section, SectionHead } from "../Section";
import { services } from "@/lib/content";

export function Services() {
  return (
    <Section id="leistungen">
      <SectionHead title="Leistungen" aside={<p className="label">02 / Was wir machen</p>} />
      <ul className="grid grid-cols-1 border-t border-night sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, i) => (
          <li key={service.title} className="border-b border-ice pb-8 pr-6 pt-6">
            <p className="label mb-12">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mb-2 text-2xl font-semibold">{service.title}</h3>
            <p className="text-base text-body">{service.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
