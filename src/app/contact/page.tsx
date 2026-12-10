import type { Metadata } from "next";
import { pages } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { ContactSection } from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description: pages.contact.intro,
};

export default function ContactPage() {
  const page = pages.contact;
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} intro={page.intro} image={page.image} />
      <ContactSection />
    </>
  );
}
