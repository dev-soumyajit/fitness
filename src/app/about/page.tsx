import type { Metadata } from "next";
import { pages } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { AboutPreview } from "@/components/home/AboutPreview";
import { WhyTuskedFit } from "@/components/home/WhyTuskedFit";
import { BookingCTA } from "@/components/home/BookingCTA";

export const metadata: Metadata = {
  title: "About",
  description: pages.about.intro,
};

export default function AboutPage() {
  const page = pages.about;
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} intro={page.intro} image={page.image} />
      <AboutPreview index={1} showCta={false} />
      <WhyTuskedFit index={2} />
      <BookingCTA />
    </>
  );
}
