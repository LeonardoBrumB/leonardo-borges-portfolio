import Hero from "@/components/Hero";
import Work from "@/components/Work";
import { About, Contact, Faq, Footer, Process, Services } from "@/components/Sections";
import { me, siteUrl } from "@/config/site";

export default function Home() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: me.name,
    jobTitle: me.role,
    url: siteUrl,
    email: me.email,
    sameAs: ["https://github.com/LeonardoBrumB"],
    address: { "@type": "PostalAddress", addressLocality: "Esteio", addressCountry: "BR" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <main>
        <Hero />
        <Work />
        <Services />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
