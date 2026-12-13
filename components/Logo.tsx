import Link from "next/link";

type LogoProps = {
  /** "light" = Nachtblau auf Weiß (Punkt Sonnengelb), "dark" = Weiß auf Nachtblau/Blau (Punkt Gelb) */
  variant?: "light" | "dark";
  className?: string;
};

/** Wortmarke "aix." – der Punkt ist immer gelb. */
export function Logo({ variant = "light", className = "" }: LogoProps) {
  const dot = variant === "light" ? "text-sun" : "text-yellow";
  const text = variant === "light" ? "text-night" : "text-white";

  return (
    <Link
      href="/"
      aria-label="Studioaix – zur Startseite"
      className={`font-logo font-bold leading-none tracking-[-0.03em] ${text} hover:text-inherit ${className}`}
    >
      aix<span className={dot}>.</span>
    </Link>
  );
}
