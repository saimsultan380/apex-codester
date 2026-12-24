import { ContactForm } from "@/components/home/contact-cta";
import { ButtonLink } from "@/components/ui/button-link";
import { contactPage } from "@/content/about";
import { site } from "@/content/site";
import { breadcrumbSchema, pageMetadata, serializeSchema } from "@/lib/seo";
import { ArrowUpRight, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const contactImage = "/contact-hero.webp";

export const metadata = pageMetadata("/contact/", "Contact the Studio", contactPage.lede, contactImage);

const nextSteps = [
  ["We review your brief", "Tell us what you need, what’s already in place, and when you’d like to start."],
  ["We clarify the scope", "If we need more detail, we’ll ask a few questions or suggest a short discovery call."],
  ["We agree on the next step", "If the project is a fit, we’ll outline the scope, timing, and what we need from your team."],
] as const;

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1360px] px-5 pt-28 pb-16 md:px-10 md:pt-36 md:pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: serializeSchema(breadcrumbSchema([{ name: "Contact", path: "/contact/" }])),
      }} />

      <section aria-labelledby="contact-title" className="grid items-center gap-10 pb-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-20">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-data">{contactPage.eyebrow}</p>
          <h1 id="contact-title" className="mt-5 max-w-[13ch] font-display text-[clamp(2.5rem,5.5vw,5.4rem)] leading-[1.02] tracking-[-0.05em] text-text">
            {(() => {
              const words = contactPage.title.trim().split(/\s+/);
              const last = words.pop() ?? "";
              return (
                <>
                  {words.join(" ")}{" "}
                  <span className="inline-block font-serif font-normal italic leading-[1.08] tracking-[-0.01em] text-brand-gradient">
                    {last}
                  </span>
                </>
              );
            })()}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{contactPage.lede}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href="#contact" variant="contrast">Send a project brief</ButtonLink>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-12 items-center gap-2 text-sm font-medium hover:text-accent">
              <Mail aria-hidden className="size-4 shrink-0" /> Email the studio
            </a>
          </div>
        </div>
        <Image
          src={contactImage}
          width={960}
          height={960}
          alt=""
          sizes="(max-width: 540px) 88vw, 440px"
          loading="eager"
          className="mx-auto h-auto w-[92%] max-w-[440px] rounded-3xl border border-border shadow-xl shadow-black/10"
        />
      </section>

      <section id="contact" aria-labelledby="brief-title" className="grid scroll-mt-24 gap-8 border-t border-border py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-20">
        <div>
          <h2 id="brief-title" className="font-display text-[clamp(2rem,4vw,3.8rem)] leading-tight tracking-[-0.045em] text-text">
            Share your{" "}
            <span className="inline-block font-serif font-normal italic text-brand-gradient">
              project brief.
            </span>
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted">A few sentences are enough to start. Include your current website if you have one, what you’d like to achieve, and any launch dates we should work around.</p>
          <div className="mt-7 rounded-2xl border border-border bg-surface-2 p-5">
            <h3 className="font-display text-lg tracking-tight">Prefer email?</h3>
            <a href={`mailto:${site.email}`} className="mt-2 inline-block break-all text-sm font-medium text-accent hover:underline">{site.email}</a>
          </div>
        </div>
        <ContactForm />
      </section>

      <section aria-labelledby="next-title" className="border-t border-border pt-12 md:pt-16">
        <h2 id="next-title" className="font-display text-[clamp(2rem,3.6vw,3.4rem)] tracking-[-0.04em] text-text">
          What happens{" "}
          <span className="inline-block font-serif font-normal italic text-brand-gradient">
            next?
          </span>
        </h2>
        <ol className="mt-7 grid gap-5 md:grid-cols-3">
          {nextSteps.map(([title, description]) => (
            <li key={title} className="rounded-2xl border border-border bg-surface-1 p-6">
              <h3 className="font-display text-xl tracking-tight">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{description}</p>
            </li>
          ))}
        </ol>
        <Link href="/process/" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">
          See how we work <ArrowUpRight aria-hidden className="size-4" />
        </Link>
      </section>
    </div>
  );
}
