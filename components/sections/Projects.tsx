import Link from "next/link";
import { Section, SectionHead } from "../Section";
import { projects, type Project } from "@/lib/content";

const tones: Record<Project["tone"], { box: string; dot: string }> = {
  night: { box: "bg-night text-white", dot: "text-yellow" },
  mist: { box: "bg-mist text-night", dot: "text-sun" },
  blue: { box: "bg-blue text-white", dot: "text-yellow" },
};

export function Projects() {
  return (
    <Section id="projekte">
      <SectionHead
        title="Ausgewählte Projekte"
        aside={
          <Link href="/#projekte" className="text-base underline underline-offset-4">
            Alle Projekte
          </Link>
        }
      />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {projects.map((project, i) => {
          const tone = tones[project.tone];
          return (
            <Link key={i} href={project.href} className="group flex flex-col gap-4">
              <div className={`flex aspect-[4/3] items-end p-6 ${tone.box}`}>
                <span className="font-logo text-[64px] font-bold leading-none tracking-[-0.03em]">
                  {String(i + 1).padStart(2, "0")}
                  <span className={tone.dot}>.</span>
                </span>
              </div>
              <div>
                <p className="label">{project.category}</p>
                <h3 className="mt-1 text-2xl font-semibold group-hover:text-blue">{project.name}</h3>
              </div>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
