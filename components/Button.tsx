import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  /** "primary" = Blau mit weißer Schrift, "accent" = Gelb auf dunklen Flächen */
  variant?: "primary" | "accent";
};

export function Button({ href, children, variant = "primary" }: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-blue text-white hover:bg-night hover:text-white"
      : "bg-yellow text-night hover:bg-white hover:text-night";

  return (
    <Link
      href={href}
      className={`inline-flex min-h-[52px] items-center px-7 text-base font-semibold ${styles}`}
    >
      {children}
    </Link>
  );
}
