import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  /** "primary" = schwarz gefüllt, "outline" = schwarzer Rahmen */
  variant?: "primary" | "outline";
};

export function Button({ href, children, variant = "primary" }: ButtonProps) {
  const styles = {
    primary: "bg-ink text-paper hover:bg-pencil",
    outline: "border border-ink text-ink hover:bg-ink hover:text-paper",
  }[variant];

  return (
    <Link href={href} className={`inline-flex min-h-[48px] items-center px-6 text-sm font-medium ${styles}`}>
      {children}
    </Link>
  );
}
