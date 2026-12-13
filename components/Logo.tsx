import Link from "next/link";
import { SecretDot } from "./SecretDot";

/** Wortmarke "aix." – schwarz, der Punkt immer gelb. Langes Drücken auf den Punkt öffnet /privat. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      draggable={false}
      aria-label="Studioaix – zur Startseite"
      className={`font-logo font-bold leading-none tracking-[-0.03em] text-ink ${className}`}
    >
      aix
      <SecretDot />
    </Link>
  );
}
