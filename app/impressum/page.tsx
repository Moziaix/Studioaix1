import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Impressum",
  alternates: { canonical: "/impressum" },
};

export default function Impressum() {
  return (
    <LegalPage title="Impressum">
      <p>[Name, Anschrift und Kontaktdaten nach § 5 ECG und § 25 MedienG folgen.]</p>
    </LegalPage>
  );
}
