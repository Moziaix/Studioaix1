import Link from "next/link";
import { Section, SectionHead } from "../Section";
import { posts } from "@/lib/content";

export function Journal() {
  return (
    <Section id="journal">
      <SectionHead
        title="Journal"
        aside={
          <Link href="/#journal" className="text-base underline underline-offset-4">
            Alle Beiträge
          </Link>
        }
      />
      <ul className="border-t border-white">
        {posts.map((post) => (
          <li key={post.title} className="border-b border-ice">
            <Link
              href={post.href}
              className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-6"
            >
              <span className="font-heading text-[24px] font-semibold">{post.title}</span>
              <span className="label">{post.tag}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
