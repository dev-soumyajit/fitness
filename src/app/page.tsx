import { brand, contact, site, socials, trainer } from "@/lib/content";
import { Hero } from "@/components/home/Hero";
import { BrandStatement } from "@/components/home/BrandStatement";
import { ZoomPortal } from "@/components/home/ZoomPortal";
import { AboutPreview } from "@/components/home/AboutPreview";
import { TrainingPrograms } from "@/components/home/TrainingPrograms";
import { BootcampSpotlight } from "@/components/home/BootcampSpotlight";
import { WhyTuskedFit } from "@/components/home/WhyTuskedFit";
import { Testimonials } from "@/components/home/Testimonials";
import { Transformation } from "@/components/home/Transformation";
import { BookingCTA } from "@/components/home/BookingCTA";

/* Structured data, mirroring what the current site publishes (street address
   intentionally omitted). */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  url: site.url,
  description: site.description,
  logo: new URL(brand.logo.badge, site.url).toString(),
  image: new URL(brand.logo.badge, site.url).toString(),
  telephone: contact.phone.verified ? contact.phone.href?.replace("tel:", "") : undefined,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Leesburg",
    addressRegion: "VA",
    addressCountry: "US",
  },
  foundingDate: brand.established,
  founder: { "@type": "Person", name: trainer.fullName, alternateName: trainer.name },
  sameAs: socials.map((s) => s.href),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <BrandStatement />
      <ZoomPortal />
      <AboutPreview />
      <TrainingPrograms />
      <BootcampSpotlight />
      <WhyTuskedFit />
      <Testimonials />
      <Transformation />
      <BookingCTA />
    </>
  );
}
