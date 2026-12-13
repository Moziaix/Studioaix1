import type { ReactNode } from "react";

/** Einfaches Layout für Textseiten wie Impressum und Datenschutz. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="container-page py-24">
      <h1 className="mb-12 text-[clamp(40px,5vw,64px)] font-semibold leading-[1.1] tracking-[-0.02em]">
        {title}
      </h1>
      <div className="max-w-[65ch] space-y-6 text-body">{children}</div>
    </article>
  );
}
