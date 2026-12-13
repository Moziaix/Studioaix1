import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type PageProps = {
  title: string;
  /** Kleine Notiz über dem Titel, z. B. ein Datum oder Ort */
  note?: string;
  children: ReactNode;
};

/**
 * Rahmen für Unterseiten: Notiz, großer Titel, darunter freier Inhalt.
 * Vorlage zum Kopieren: app/_vorlage/page.tsx
 */
export function Page({ title, note, children }: PageProps) {
  return (
    <article className="container-page pb-32 pt-16 md:pt-24">
      <Reveal trigger="load">
        {note && <p className="label mb-6">{note}</p>}
        <h1 className="max-w-[18ch] text-[clamp(44px,8vw,112px)] font-semibold leading-[0.95] tracking-[-0.03em]">
          {title}
        </h1>
      </Reveal>
      <Reveal className="mt-16 max-w-[62ch] space-y-6 md:ml-[20%]">{children}</Reveal>
    </article>
  );
}
