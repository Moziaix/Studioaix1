import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-[#1e3366] bg-night text-night-soft">
      <div className="container-page flex flex-wrap items-center justify-between gap-4 py-8 text-sm">
        <Logo variant="dark" className="text-2xl" />
        <span>© {new Date().getFullYear()} Studioaix</span>
        <nav aria-label="Rechtliches" className="flex gap-6">
          <Link href="/impressum" className="hover:text-white">Impressum</Link>
          <Link href="/datenschutz" className="hover:text-white">Datenschutz</Link>
        </nav>
      </div>
    </footer>
  );
}
