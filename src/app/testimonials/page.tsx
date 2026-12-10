import type { Metadata } from "next";
import { pages } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { Testimonials } from "@/components/home/Testimonials";
import { Transformation } from "@/components/home/Transformation";
import { BookingCTA } from "@/components/home/BookingCTA";

export const metadata: Metadata = {
  title: "Testimonials",
  description: pages.testimonials.intro,
};

export default function TestimonialsPage() {
  const page = pages.testimonials;
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} intro={page.intro} image={page.image} />
      <Testimonials index={1} />
      <Transformation index={2} />
      <BookingCTA />
    </>
  );
}
