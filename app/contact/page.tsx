import { ContactCta } from "@/components/home/contact-cta";
import { contactPage } from "@/content/about";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: contactPage.lede,
};

export default function ContactPage() {
  return (
    <div className="pt-16">
      <ContactCta />
    </div>
  );
}
