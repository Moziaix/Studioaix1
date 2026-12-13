import Link from "next/link";
import { Logo } from "./Logo";
import { features, nav } from "@/lib/site";

export function Header() {
  return (
    <header>
      <div className="container-page flex flex-wrap items-center justify-between gap-4 py-6">
        <Logo className="text-[28px]" />
        {features.nav && (
          <nav aria-label="Hauptnavigation">
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-pencil">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
