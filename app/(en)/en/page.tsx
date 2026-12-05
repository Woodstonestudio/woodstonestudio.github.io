import { SalonBand } from "@/components/salon-band";
import { LatestPosts } from "@/components/latest-posts";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { JoVVo } from "@/components/jovvo-section";
import { ShqipTR } from "@/components/shqiptr-section";
import { BalkanTR } from "@/components/balkantr-section";
import { Services } from "@/components/services";
import { WorkShowcase } from "@/components/work-showcase";
import { Testimonials } from "@/components/testimonials";
import { IdeaCTA } from "@/components/idea-cta";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { FAQ } from "@/components/faq";
import { QuickAnswers } from "@/components/quick-answers";
import { enNav, enHero, enSections } from "@/lib/i18n";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/en",
    languages: {
      tr: "https://woodstonestudio.com/",
      en: "https://woodstonestudio.com/en",
      "x-default": "https://woodstonestudio.com/",
    },
  },
};

export default function HomeEN() {
  return (
    <>
      <Nav t={enNav} />
      <main>
        <Hero t={enHero} />
        <BalkanTR t={enSections.balkantr} />
        <ShqipTR t={enSections.shqiptr} />
        <JoVVo t={enSections.jovvo} />
        <QuickAnswers locale="en" />
        <Services t={enSections.services} />
        <SalonBand locale="en" />
        <Testimonials t={enSections.testimonials} />
        <WorkShowcase t={enSections.work} />
        <IdeaCTA t={enSections.idea} />
        <LatestPosts locale="en" />
        <FAQ t={enSections.faq} />
        <Contact t={enSections.contact} locale="en" />
      </main>
      <Footer t={enSections.footer} />
    </>
  );
}
