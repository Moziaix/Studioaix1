import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
};

/**
 * Rahmen für jeden Abschnitt der Seite.
 * Der Inhalt blendet beim Hineinscrollen sanft ein (siehe Reveal.tsx).
 */
export function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`}>
      <Reveal className="container-page py-24">{children}</Reveal>
    </section>
  );
}

type SectionHeadProps = {
  title: string;
  aside?: ReactNode;
};

/** Überschrift links, Label oder Link rechts. */
export function SectionHead({ title, aside }: SectionHeadProps) {
  return (
    <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4">
      <h2 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.02em]">{title}</h2>
      {aside}
    </div>
  );
}
