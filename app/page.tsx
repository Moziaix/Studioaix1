import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Process } from "@/components/sections/Process";
import { Journal } from "@/components/sections/Journal";
import { Contact } from "@/components/sections/Contact";
import { features, site } from "@/lib/site";

// Strukturierte Daten für Google (Organisation / Dienstleister)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  description: site.description,
  email: site.email,
  logo: `${site.url}/logo/aix-avatar-blau.svg`,
  areaServed: ["AT", "DE"],
  knowsAbout: ["Webdesign", "Branding", "SEO", "KI-Workflows"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Services />
      {features.projects && <Projects />}
      <Process />
      <Journal />
      <Contact />
    </>
  );
}
