import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  /** "primary" = Blau mit weißer Schrift, "outline" = Rahmen in Nachtblau, "accent" = Gelb auf dunklen Flächen */
  variant?: "primary" | "outline" | "accent";
};

export function Button({ href, children, variant = "primary" }: ButtonProps) {
  const styles = {
    primary: "bg-blue text-white hover:bg-night hover:text-white",
    outline: "border border-night text-night hover:border-blue hover:text-blue",
    accent: "bg-yellow text-night hover:bg-white hover:text-night",
  }[variant];

  return (
    <Link
      href={href}
      className={`inline-flex min-h-[52px] items-center px-7 text-base font-semibold ${styles}`}
    >
      {children}
    </Link>
  );
}
