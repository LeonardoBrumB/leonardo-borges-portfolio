import Hero from "@/components/Hero";
import Work from "@/components/Work";
import { Contact, Process, Services } from "@/components/Sections";
import { me } from "@/config/site";

export default function Home() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: me.name,
    jobTitle: me.role,
    email: me.email,
    address: { "@type": "PostalAddress", addressLocality: "Esteio", addressCountry: "BR" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Hero />
      <Work />
      <Services />
      <Process />
      <Contact />
    </>
  );
}
