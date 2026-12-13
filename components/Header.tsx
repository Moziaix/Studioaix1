import Link from "next/link";
import { Logo } from "./Logo";
import { features, nav } from "@/lib/site";

export function Header() {
  return (
    <header>
      <div className="container-page flex flex-wrap items-center justify-between gap-4 py-6">
        <Logo variant="dark" className="text-[32px]" />
        {features.nav && (
          <nav aria-label="Hauptnavigation">
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-base">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
