import type { Metadata } from "next";
import type { ReactNode } from "react";

// Privater Bereich: nicht in Suchmaschinen
export const metadata: Metadata = {
  title: "Privat",
  robots: { index: false, follow: false },
};

export default function PrivatLayout({ children }: { children: ReactNode }) {
  return children;
}
