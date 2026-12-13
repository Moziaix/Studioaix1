import { Hero } from "@/components/sections/Hero";
import { Contact } from "@/components/sections/Contact";
import { DotField } from "@/components/sections/DotField";
import { site } from "@/lib/site";

// Strukturierte Daten für Google
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description: site.description,
  email: site.email,
  logo: `${site.url}/logo/aix-avatar-hell.svg`,
  founder: { "@type": "Person", name: "Moritz Aigner" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <DotField />
      <Contact />
    </>
  );
}
