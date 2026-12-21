import { Hero } from "@/components/hero/hero";
import { ContactCta } from "@/components/home/contact-cta";
import { EngagementModels } from "@/components/home/engagement-models";
import { Faq } from "@/components/home/faq";
import { IconCloud } from "@/components/home/icon-cloud";
import { Industries } from "@/components/home/industries";
import { Legacy } from "@/components/home/legacy";
import { Process } from "@/components/home/process";
import { SelectedWork } from "@/components/home/selected-work";
import { Services } from "@/components/home/services";
import { Statement } from "@/components/home/statement";
import { Testimonials } from "@/components/home/testimonials";
import { faqSection } from "@/content/home";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqSection.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Statement />
      <Services />
      <SelectedWork />
      <Industries />
      <IconCloud />
      <Legacy />
      <EngagementModels />
      <Process />
      <Testimonials />
      <Faq />
      <ContactCta />
    </>
  );
}
