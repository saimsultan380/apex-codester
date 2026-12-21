import { ServiceHeroGraphic } from "@/components/services/service-hero-graphic";
import { ButtonLink } from "@/components/ui/button-link";
import {
  allServiceSlugs,
  getServiceGroup,
  getServiceItem,
  services,
} from "@/content/services";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return allServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const group = getServiceGroup(slug);
  if (group) return { title: group.label, description: group.summary };
  const child = getServiceItem(slug);
  if (!child) return {};
  return { title: child.item.label, description: child.item.summary };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const group = getServiceGroup(slug);

  if (group) {
    const related = services.filter((s) => s.slug !== group.slug).slice(0, 3);

    return (
      <div className="pt-28 pb-24 md:pt-36">
        {/* Service Hero with Bespoke Graphic */}
        <section className="px-5 pb-16 md:px-10">
          <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <div>
              <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted">
                <Link href="/services" className="hover:text-text">
                  Services
                </Link>
                <span aria-hidden>/</span>
                <span className="text-accent-data">{group.label}</span>
              </nav>

              <h1 className="font-display text-[clamp(2.6rem,5.2vw,4.8rem)] leading-[0.95] tracking-[-0.045em] text-text">
                {group.heroTitle}{" "}
                <span className="font-serif font-normal italic text-brand-gradient">
                  {group.heroAccent}
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
                {group.body}
              </p>

              {/* Tech Stack Badges */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                {group.logos.map((logo) => (
                  <div
                    key={logo.name}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface-1 px-3 py-1.5 text-xs text-text/85"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={logo.src}
                      alt={logo.name}
                      className="h-4 w-4 object-contain"
                    />
                    <span>{logo.name}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/contact" variant="white">
                  Start a project
                </ButtonLink>
                <ButtonLink href="#capabilities" variant="glass">
                  See capabilities
                </ButtonLink>
              </div>
            </div>

            <div>
              <ServiceHeroGraphic slug={group.slug} />
            </div>
          </div>
        </section>

        {/* Key Outcomes Strip */}
        <section className="border-y border-border bg-surface-1/40 px-5 py-10 md:px-10">
          <div className="mx-auto grid max-w-[1440px] gap-6 sm:grid-cols-3">
            {group.outcomes.map((outcome) => (
              <div key={outcome.label} className="border-l border-border pl-5">
                <p className="font-display text-3xl font-semibold tracking-[-0.04em] text-text md:text-4xl">
                  {outcome.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">
                  {outcome.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Capabilities / Sub-Services Grid */}
        <section id="capabilities" className="px-5 py-20 md:px-10">
          <div className="mx-auto max-w-[1440px]">
            <p className="text-xs uppercase tracking-[0.2em] text-accent-data">
              Capabilities
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[0.98] tracking-[-0.04em] text-text">
              Inside{" "}
              <span className="font-serif font-normal italic text-brand-gradient">
                {group.label}.
              </span>
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item, idx) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group flex flex-col justify-between rounded-3xl border border-border bg-surface-1/90 p-6 shadow-[inset_0_1px_0_var(--highlight)] transition-all duration-200 hover:-translate-y-1 hover:border-white/25"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-muted">
                        0{idx + 1}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-white/30 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-medium tracking-[-0.03em] text-text group-hover:text-white">
                      {item.label}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {item.summary}
                    </p>
                  </div>
                  <p className="mt-6 text-xs font-medium uppercase tracking-[0.14em] text-accent-data">
                    View scope →
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Deliverables & Ideal Fit */}
        <section className="border-t border-border px-5 py-20 md:px-10">
          <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-2">
            <div className="rounded-3xl border border-border bg-surface-1/90 p-7 md:p-9">
              <p className="text-xs uppercase tracking-[0.18em] text-accent-data">
                What You Receive
              </p>
              <h2 className="mt-3 font-display text-2xl tracking-[-0.03em] text-text md:text-3xl">
                Concrete deliverables.
              </h2>
              <ul className="mt-6 space-y-3.5">
                {group.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-sm text-text/90">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-data" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-border bg-surface-1/90 p-7 md:p-9">
              <p className="text-xs uppercase tracking-[0.18em] text-accent">
                Ideal Fit
              </p>
              <h2 className="mt-3 font-display text-2xl tracking-[-0.03em] text-text md:text-3xl">
                Built for teams ready to move.
              </h2>
              <ul className="mt-6 space-y-3.5">
                {group.idealFor.map((fit) => (
                  <li key={fit} className="flex items-start gap-3 text-sm text-muted">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{fit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Service FAQs */}
        <section className="border-t border-border px-5 py-20 md:px-10">
          <div className="mx-auto max-w-[1440px]">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">FAQ</p>
            <h2 className="mt-3 font-display text-3xl tracking-[-0.04em] text-text">
              Common questions on {group.label}.
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {group.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-border bg-surface-1/80 p-6"
                >
                  <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-text">
                    {faq.q}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Practices */}
        <section className="border-t border-border px-5 pt-16 md:px-10">
          <div className="mx-auto max-w-[1440px]">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              Other Practices
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group flex items-center justify-between rounded-2xl border border-border bg-surface-1 p-5 transition-colors hover:border-white/25"
                >
                  <div>
                    <p className="font-display text-lg text-text group-hover:text-accent-data">
                      {rel.label}
                    </p>
                    <p className="mt-1 text-xs text-muted">{rel.summary}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted group-hover:text-text" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  const child = getServiceItem(slug);
  if (!child) notFound();

  const { group: parent, item } = child;
  const siblings = parent.items.filter((entry) => entry.slug !== item.slug);

  return (
    <div className="pt-28 pb-24 md:pt-36">
      <section className="px-5 pb-16 md:px-10">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div>
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted">
              <Link href="/services" className="hover:text-text">
                Services
              </Link>
              <span aria-hidden>/</span>
              <Link href={`/services/${parent.slug}`} className="hover:text-text">
                {parent.label}
              </Link>
              <span aria-hidden>/</span>
              <span className="text-accent-data">{item.label}</span>
            </nav>

            <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.96] tracking-[-0.045em] text-text">
              {item.label}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              {item.summary} {parent.body}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="white">
                {`Request scope for ${item.label}`}
              </ButtonLink>
              <ButtonLink href={`/services/${parent.slug}`} variant="glass">
                {`Back to ${parent.label}`}
              </ButtonLink>
            </div>
          </div>

          <div>
            <ServiceHeroGraphic slug={parent.slug} />
          </div>
        </div>
      </section>

      <section className="border-t border-border px-5 py-16 md:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-surface-1/90 p-7">
            <p className="text-xs uppercase tracking-[0.18em] text-accent-data">
              Included in Delivery
            </p>
            <ul className="mt-5 space-y-3">
              {parent.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm text-text/90">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-data" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-surface-1/90 p-7">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              More in {parent.label}
            </p>
            <ul className="mt-5 divide-y divide-border">
              {siblings.map((sib) => (
                <li key={sib.slug}>
                  <Link
                    href={`/services/${sib.slug}`}
                    className="flex items-center justify-between py-3 text-sm text-text/85 transition-colors hover:text-accent-data"
                  >
                    <span>{sib.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
