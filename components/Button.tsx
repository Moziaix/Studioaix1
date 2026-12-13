import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  /** "primary" = Gelb mit nachtblauer Schrift, "outline" = weißer Rahmen, "accent" = wie primary */
  variant?: "primary" | "outline" | "accent";
};

export function Button({ href, children, variant = "primary" }: ButtonProps) {
  const styles = {
    primary: "bg-yellow text-night hover:bg-white hover:text-night",
    outline: "border border-white text-white hover:border-yellow hover:text-yellow",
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
