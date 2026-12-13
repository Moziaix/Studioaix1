import Link from "next/link";

/** Wortmarke "aix." – schwarz, der Punkt immer gelb. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Studioaix – zur Startseite"
      className={`font-logo font-bold leading-none tracking-[-0.03em] text-ink ${className}`}
    >
      aix<span className="text-sun">.</span>
    </Link>
  );
}
