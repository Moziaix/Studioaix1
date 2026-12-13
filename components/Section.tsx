import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
};

/**
 * Rahmen für jeden Abschnitt der Seite.
 * Später kann hier zentral eine Framer-Motion-Einblendung ergänzt werden
 * (z. B. <motion.section> mit whileInView), ohne die Abschnitte anzufassen.
 */
export function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 border-t border-ice ${className}`}>
      <div className="container-page py-24">{children}</div>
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
