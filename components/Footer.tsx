import Link from "next/link";

export function Footer() {
  return (
    <footer className="text-pencil">
      <div className="container-page flex flex-wrap items-center justify-between gap-4 py-10 text-[13px]">
        <span>© {new Date().getFullYear()} Studioaix · Moritz Aigner</span>
        <nav aria-label="Rechtliches" className="flex gap-6">
          <Link href="/impressum" className="hover:text-ink">Impressum</Link>
          <Link href="/datenschutz" className="hover:text-ink">Datenschutz</Link>
        </nav>
      </div>
    </footer>
  );
}
