import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { missingPage } from "@/content/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: missingPage.body,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="flex min-h-svh flex-col justify-center px-5 pt-28 pb-16 md:px-10">
      <div className="mx-auto w-full max-w-[1440px]">
        <h1 className="max-w-[12ch] font-display text-[clamp(3rem,7vw,7rem)] leading-[0.95] tracking-[-0.045em]">
          {missingPage.title}
        </h1>
        <p className="mt-6 max-w-md text-lg text-muted">{missingPage.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={missingPage.cta.href}>{missingPage.cta.label}</ButtonLink>
          <ButtonLink href="/services/" variant="secondary">Services</ButtonLink>
          <ButtonLink href="/contact/" variant="secondary">Contact</ButtonLink>
        </div>
      </div>
    </section>
  );
}
