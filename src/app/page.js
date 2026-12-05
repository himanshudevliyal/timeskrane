import Navbar from "@/componts/nav";
import SlickSlider from "@/componts/slider";
import CardsSection from "@/componts/products";
import UniqueFeatures from "@/componts/why-chose-us";
import Footer from "@/componts/footer";
import ServiceCards from "@/componts/services";
import GridGallery from "@/componts/gallery";
import About from "@/componts/about";
import Regions from "@/componts/regions";
import Intro from "@/componts/intro";
import HomeFaq, { homeFaqs } from "@/componts/home-faq";

export const metadata = {
  alternates: {
    canonical: "/",
  },
};

const SITE = "https://www.timeskrane.com";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "Times Krane",
      url: SITE,
      description:
        "Times Krane is an EOT crane manufacturer in India, based in Faridabad, building single girder, double girder and underslung EOT cranes.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Faridabad",
        addressRegion: "Haryana",
        addressCountry: "IN",
      },
      areaServed: { "@type": "Country", name: "India" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Times Krane",
      publisher: { "@id": `${SITE}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE}/#faq`,
      // Same list as the visible FAQ section, so the two always match.
      mainEntity: homeFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Navbar></Navbar>
      <SlickSlider></SlickSlider>
      <Intro />
      <About></About>
      <UniqueFeatures />
      <CardsSection />
      <ServiceCards></ServiceCards>

      <Regions />

      <GridGallery></GridGallery>
      <HomeFaq />
      <Footer />
    </>
  );
}
