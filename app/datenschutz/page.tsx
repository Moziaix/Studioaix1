import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Datenschutz",
  alternates: { canonical: "/datenschutz" },
};

export default function Datenschutz() {
  return (
    <LegalPage title="Datenschutz">
      <p>[Datenschutzerklärung folgt.]</p>
    </LegalPage>
  );
}
