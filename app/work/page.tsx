import { OverviewHero } from "@/components/layout/overview-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { WorkIndex } from "@/components/work/work-index";
import { workPage } from "@/content/cases";
import { breadcrumbSchema, pageMetadata, serializeSchema } from "@/lib/seo";

const heroImage = "/work-hero.webp";
export const metadata = pageMetadata("/work/", "Selected Web Design & Software Projects", workPage.lede, heroImage);

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-16 md:px-10 md:pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: serializeSchema(breadcrumbSchema([{ name: "Work", path: "/work/" }])),
      }} />
      <OverviewHero eyebrow={workPage.eyebrow} title={workPage.title} accent={workPage.accent} description={workPage.lede} image={heroImage}>
        <ButtonLink href="#projects" variant="contrast">Browse projects</ButtonLink>
        <ButtonLink href="/services/" variant="glass">Explore our services</ButtonLink>
      </OverviewHero>

      <section aria-labelledby="projects" className="border-t border-border py-12 md:py-16">
        <h2 id="projects" className="mb-6 scroll-mt-24 font-display text-3xl tracking-[-0.04em] md:text-4xl">Explore the portfolio</h2>
        <WorkIndex />
      </section>

      <section className="flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-border bg-surface-2 p-6 md:p-10">
        <div>
          <h2 className="font-display text-3xl tracking-[-0.04em]">Working on something similar?</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">Tell us which project caught your eye and what you’d like your own site to do.</p>
        </div>
        <ButtonLink href="/contact/" variant="contrast">Discuss your project</ButtonLink>
      </section>
    </div>
  );
}
