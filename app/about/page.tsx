import { OverviewHero } from "@/components/layout/overview-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { aboutPage } from "@/content/about";
import { breadcrumbSchema, pageMetadata, serializeSchema } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const heroImage = "/about-hero.webp";
export const metadata = pageMetadata("/about/", "About the Web Development & Growth Studio", aboutPage.lede, heroImage);

const checkpoints = [
  ["Before we build", "Share your goals, current site, and constraints. We agree on scope, responsibilities, and the decisions that need your approval."],
  ["During the project", "Review layouts, content, or a staging build at the agreed checkpoints. Your team gets time to try the journeys customers will use."],
  ["At handover", "We walk through the delivered work and the agreed documentation and access. We can scope ongoing maintenance or growth work separately."],
] as const;

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-16 md:px-10 md:pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: serializeSchema(breadcrumbSchema([{ name: "About", path: "/about/" }])),
      }} />
      <OverviewHero eyebrow={aboutPage.eyebrow} title={aboutPage.title} accent={aboutPage.accent} description={aboutPage.lede} image={heroImage}>
        <ButtonLink href="/work/" variant="contrast">See our work</ButtonLink>
        <ButtonLink href="/process/" variant="glass">How we work</ButtonLink>
      </OverviewHero>

      <section className="grid gap-6 border-y border-border py-14 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-20">
        <h2 className="font-display text-3xl tracking-[-0.045em] md:text-5xl">How the studio grew</h2>
        <p className="max-w-3xl text-lg leading-relaxed text-muted md:text-xl">{aboutPage.story}</p>
      </section>

      <section className="py-14 md:py-20">
        <h2 className="font-display text-3xl tracking-[-0.04em] md:text-4xl">What guides our work</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {aboutPage.principles.map((item) => (
            <div key={item.title} className="rounded-3xl border border-border bg-surface-1 p-6 md:p-8">
              <h3 className="font-display text-xl tracking-tight">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 rounded-3xl border border-border bg-surface-2 p-6 md:p-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <h2 className="max-w-sm font-display text-3xl tracking-[-0.04em] md:text-4xl">What it’s like to work with us</h2>
          <Link href="/process/" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">See the full process <ArrowUpRight aria-hidden className="size-4" /></Link>
        </div>
        <ol className="divide-y divide-border border-y border-border">
          {checkpoints.map(([title, detail]) => (
            <li key={title} className="py-4">
              <h3 className="font-display text-xl tracking-tight">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-9">
        <div>
          <h2 className="font-display text-3xl tracking-[-0.04em]">Tell us what you’re working on</h2>
          <p className="mt-2 text-muted">Share what you want to change and what’s getting in the way.</p>
        </div>
        <ButtonLink href="/contact/" variant="contrast">Send a project brief</ButtonLink>
      </section>
    </div>
  );
}
