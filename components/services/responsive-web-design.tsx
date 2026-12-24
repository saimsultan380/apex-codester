import { ButtonLink } from "@/components/ui/button-link";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Laptop,
  Monitor,
  Plus,
  Smartphone,
  Tablet,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export const responsiveDesign = {
  slug: "responsive-web-design",
  title: "Responsive Web Design for Mobile, Tablet & Desktop | Apex Codester",
  description:
    "Design and engineer responsive websites that adapt cleanly across phones, tablets, and wide monitors—with readable typography, zero layout shift, and tested mobile forms.",
  headline:
    "Responsive Web Design Built for Every Screen, Tap & Breakpoint",
  image: "/services/responsive-web-design.webp",
} as const;

const breakpoints = [
  {
    icon: Smartphone,
    range: "320px – 639px",
    label: "Mobile",
    nav: "Thumb-friendly drawer with visible focus & clean close target",
    layout: "Single-column stack; wide tables convert into grouped cards",
    cta: "Full-width tap targets (44px+ height) above the keyboard fold",
  },
  {
    icon: Tablet,
    range: "640px – 1023px",
    label: "Tablet",
    nav: "Compact bar with balanced spacing and zero wrapped nav items",
    layout: "2-column fluid grid preserving image aspect ratios",
    cta: "Side-by-side form inputs with readable validation feedback",
  },
  {
    icon: Laptop,
    range: "1024px – 1439px",
    label: "Laptop",
    nav: "Full horizontal navigation with hover/focus dropdowns",
    layout: "Split hero & asymmetric editorial columns with sticky sidebars",
    cta: "Inline primary + secondary actions aligned to the reading grid",
  },
  {
    icon: Monitor,
    range: "1440px+",
    label: "Wide Desktop",
    nav: "Centered 1360px–1440px container preventing ultra-wide drift",
    layout: "Balanced line lengths (max 65ch) so copy stays comfortable to scan",
    cta: "Generous negative space without stretched backgrounds",
  },
] as const;

const stressTests = [
  {
    num: "01",
    title: "Comparison tables on a phone",
    detail:
      "Wide feature tables lose meaning when column headers scroll off-screen. We restructure them into grouped mobile cards with repeated labels and pricing.",
  },
  {
    num: "02",
    title: "Keyboards covering form errors",
    detail:
      "When an on-screen keyboard opens on iOS or Android, validation messages and submit buttons often disappear. We test every form with the keyboard active.",
  },
  {
    num: "03",
    title: "Zero layout shift (CLS < 0.05)",
    detail:
      "Images, fonts and embeds reserve exact dimensions before loading so buttons never jump underneath a visitor's finger mid-tap.",
  },
  {
    num: "04",
    title: "Sticky bars & overlapping widgets",
    detail:
      "Fixed headers and chat widgets frequently cover anchor headings or mobile checkouts. We set scroll-margin offsets and safe bottom spacing.",
  },
  {
    num: "05",
    title: "Long labels & zoomed text",
    detail:
      "We test 200% browser zoom and real, multi-line headings so cards, pills and navigation never clip or collide horizontally.",
  },
  {
    num: "06",
    title: "Keyboard & screen-reader parity",
    detail:
      "Mobile drawers, accordions and tabs support full keyboard navigation, visible focus rings and proper ARIA states.",
  },
] as const;

const reasons = [
  {
    tag: "Fluid Tokens",
    name: "One design system across every width",
    detail:
      "Instead of maintaining separate mobile and desktop hacks, we define fluid clamp() typography and spacing tokens that scale smoothly between breakpoints.",
  },
  {
    tag: "Real-Device QA",
    name: "Tested beyond Figma artboards",
    detail:
      "Breakpoints look fine in static mockups and break at 390px or 820px in real browsers. We test live builds across actual phone, tablet and desktop viewports.",
  },
  {
    tag: "Conversion Focus",
    name: "Mobile visitors can act immediately",
    detail:
      "Over 60% of first-time visits happen on a phone. We keep phone numbers, booking links and quote forms effortless to reach with one thumb.",
  },
] as const;

const faqs = [
  [
    "Can you make our existing website responsive without a full redesign?",
    "Yes. We audit where your current pages overflow, clip or hide actions on mobile, then fix the CSS grid, navigation and forms while keeping your existing visual identity.",
  ],
  [
    "Do you design responsive layouts in Figma before coding?",
    "Yes. For new builds or redesigns, we specify desktop, tablet and mobile states in Figma—including expanded menus, open accordions and form error states.",
  ],
  [
    "How do you handle complex pricing or comparison tables on mobile?",
    "We avoid horizontal scrollbars on data-heavy tables by regrouping rows into scannable per-plan cards on narrow screens while keeping the full matrix on desktop.",
  ],
  [
    "Will responsive fixes improve our Google Core Web Vitals?",
    "Yes. Reserving image dimensions, optimizing responsive srcset sizes and removing mobile layout shifts directly improve CLS, LCP and mobile usability scores.",
  ],
  [
    "Do you support both WordPress and custom Next.js builds?",
    "Yes. We implement responsive systems in custom WordPress themes, Gutenberg blocks, Shopify Liquid templates and Next.js / Tailwind CSS codebases.",
  ],
  [
    "How long does a responsive overhaul take?",
    "Targeted mobile fixes on an existing site typically ship in 1–2 weeks; full responsive design and implementation for a multi-page site runs 3–5 weeks.",
  ],
] as const;

const relatedWebServices = [
  {
    label: "Custom Website Design",
    summary: "Strategy, UX wireframes and Figma systems built around your offer.",
    href: "/services/custom-website-design/",
  },
  {
    label: "WordPress Development",
    summary: "Editable WordPress themes and Gutenberg blocks tested on mobile.",
    href: "/services/wordpress-development/",
  },
  {
    label: "Website Redesign",
    summary: "Rebuild an outdated site while protecting existing search rankings.",
    href: "/services/website-redesign/",
  },
  {
    label: "Website Maintenance",
    summary: "Ongoing updates, speed checks and cross-device QA after launch.",
    href: "/services/website-maintenance/",
  },
] as const;

const eyebrow =
  "text-xs font-medium uppercase tracking-[0.18em] text-accent-data";
const heading =
  "max-w-3xl text-balance font-display text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.06] tracking-[-0.04em] text-text";

export function ResponsiveWebDesign({
  breadcrumbs,
}: {
  breadcrumbs: ReactNode;
}) {
  return (
    <article className="mx-auto max-w-[1360px] px-5 pt-28 pb-16 md:px-10 md:pt-36">
      {/* HERO */}
      <header className="grid items-center gap-10 pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:pb-24">
        <div className="min-w-0">
          {breadcrumbs}
          <h1 className="font-display text-[clamp(2.3rem,4.4vw,4.35rem)] leading-[1.04] tracking-[-0.045em] text-balance text-text">
            Responsive Web Design Built for Every{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              Screen, Tap &amp; Breakpoint.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            Your site shouldn’t only look sharp on a 27-inch monitor. We design
            and engineer fluid layouts that adapt cleanly across phones, tablets
            and laptops—keeping navigation, tables and enquiry forms effortless.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact/" variant="contrast">
              Request a responsive audit
            </ButtonLink>
            <ButtonLink href="#scope" variant="glass">
              Explore breakpoints
            </ButtonLink>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6 text-xs font-medium text-muted sm:text-sm">
            {[
              "Fluid 320px–1600px grids",
              "44px+ mobile tap targets",
              "Zero layout shift (CLS < 0.05)",
            ].map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <Check className="size-4 text-accent-data" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[470px]">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] opacity-60"
            style={{
              background:
                "radial-gradient(circle, rgba(61,224,194,0.18), transparent 70%)",
            }}
          />
          <Image
            src={responsiveDesign.image}
            width={1000}
            height={1000}
            alt="Floating frosted-glass desktop, tablet and mobile frames showing an adaptive responsive website"
            sizes="(max-width: 539px) 88vw, 470px"
            loading="eager"
            className="h-auto w-full rounded-3xl border border-border bg-surface-1 shadow-xl shadow-black/15"
          />
        </div>
      </header>

      {/* 1. BREAKPOINT ARCHITECTURE MATRIX */}
      <section
        id="scope"
        className="scroll-mt-24 border-t border-border py-16 md:py-24"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={eyebrow}>Breakpoint System</p>
            <h2 className={`mt-3 ${heading}`}>
              How every screen{" "}
              <span className="font-serif font-normal italic text-brand-gradient">
                adapts cleanly.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted md:text-base">
            We define navigation, grid density and form behavior at every width
            before a single template goes live.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {breakpoints.map((bp) => {
            const Icon = bp.icon;
            return (
              <article
                key={bp.label}
                className="flex flex-col justify-between rounded-3xl border border-border bg-surface-1 p-6 shadow-[inset_0_1px_0_var(--highlight)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex size-10 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="font-mono text-xs text-accent-data">
                      {bp.range}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium tracking-tight text-text">
                    {bp.label}
                  </h3>

                  <dl className="mt-5 space-y-3 border-t border-border pt-4 text-xs leading-relaxed">
                    <div>
                      <dt className="font-mono uppercase tracking-[0.14em] text-muted">
                        Navigation
                      </dt>
                      <dd className="mt-1 text-text/90">{bp.nav}</dd>
                    </div>
                    <div>
                      <dt className="font-mono uppercase tracking-[0.14em] text-muted">
                        Grid &amp; Data
                      </dt>
                      <dd className="mt-1 text-text/90">{bp.layout}</dd>
                    </div>
                    <div>
                      <dt className="font-mono uppercase tracking-[0.14em] text-muted">
                        Actions
                      </dt>
                      <dd className="mt-1 text-text/90">{bp.cta}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2. WHERE MOBILE FRICTION HIDES (6 Stress Tests) */}
      <section className="border-t border-border py-16 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={eyebrow}>QA &amp; Stress Testing</p>
            <h2 className={`mt-3 ${heading}`}>
              Where we catch{" "}
              <span className="font-serif font-normal italic text-brand-gradient">
                mobile friction.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted md:text-base">
            Most responsive bugs happen between standard artboard widths. These
            are the six checks we run on every build.
          </p>
        </div>

        <Image
          src="/services/responsive-mobile-testing.webp"
          width={1050}
          height={700}
          alt="Violet glass phone with a visible focus ring on a form field and a mint action button"
          sizes="(max-width: 639px) 92vw, 620px"
          className="mx-auto mt-8 h-auto w-full max-w-[620px] rounded-3xl border border-border"
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stressTests.map((test) => (
            <article
              key={test.num}
              className="rounded-3xl border border-border bg-surface-1 p-6 shadow-[inset_0_1px_0_var(--highlight)] md:p-7"
            >
              <span className="font-mono text-xs tracking-[0.18em] text-accent">
                {test.num}
              </span>
              <h3 className="mt-3 font-display text-xl font-medium tracking-tight text-text">
                {test.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {test.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 3. WHY CHOOSE APEX CODESTER */}
      <section className="border-t border-border py-16 md:py-24">
        <h2 className={heading}>
          Why choose{" "}
          <span className="font-serif font-normal italic text-brand-gradient">
            Apex Codester?
          </span>
        </h2>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {reasons.map((reason) => (
            <article
              key={reason.name}
              className="rounded-3xl border border-border bg-surface-2/60 p-6 md:p-8"
            >
              <span className="inline-block rounded-full border border-border bg-surface-1 px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-accent-data">
                {reason.tag}
              </span>
              <h3 className="mt-5 font-display text-xl font-medium tracking-tight text-text md:text-2xl">
                {reason.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                {reason.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. FAQS */}
      <section className="grid gap-8 border-t border-border py-16 md:py-24 lg:grid-cols-[0.95fr_1.45fr] lg:gap-14">
        <div>
          <p className={eyebrow}>Questions</p>
          <h2 className={`mt-3 ${heading}`}>
            Responsive web design{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              FAQs.
            </span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Answers on retrofitting existing sites, mobile tables, Core Web
            Vitals and timelines.
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {faqs.map(([question, answer], index) => (
            <details key={question} open={index === 0} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-text [&::-webkit-details-marker]:hidden">
                <span>{question}</span>
                <Plus
                  aria-hidden
                  className="size-5 shrink-0 text-accent transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* 5. PRE-FOOTER AUDIT CHECKLIST & RELATED CAPABILITIES */}
      <section className="border-t border-border pt-16 md:pt-20">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-3xl border border-border bg-surface-1 p-6 shadow-[inset_0_1px_0_var(--highlight)] md:p-9">
            <p className={eyebrow}>Responsive Audit</p>
            <h2 className="mt-3 font-display text-2xl leading-[1.1] tracking-[-0.035em] text-text md:text-3xl">
              Send your URL for a device &amp; breakpoint check.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
              Share your current website address and the pages where mobile
              visitors drop off. We’ll review them on real viewports and send
              back a clear fix or rebuild scope.
            </p>
            <ul className="mt-6 space-y-2.5 border-t border-border pt-5 text-sm text-text/90">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-accent-data"
                />
                <span>Mobile navigation, sticky header &amp; tap-target check</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-accent-data"
                />
                <span>Core Web Vitals CLS &amp; responsive image sizing review</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-accent-data"
                />
                <span>Form usability check with on-screen keyboards open</span>
              </li>
            </ul>
            <div className="mt-6">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                <span>Request your responsive review</span>
                <ArrowUpRight aria-hidden className="size-4" />
              </Link>
            </div>
          </div>

          <nav
            aria-label="Related web development services"
            className="flex flex-col justify-between rounded-3xl border border-border bg-surface-2/60 p-6 md:p-9"
          >
            <div>
              <p className={eyebrow}>Related Capabilities</p>
              <h2 className="mt-3 font-display text-2xl leading-[1.1] tracking-[-0.035em] text-text">
                More in Web Development.
              </h2>
              <ul className="mt-6 divide-y divide-border border-y border-border">
                {relatedWebServices.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-start justify-between gap-4 py-4"
                    >
                      <div>
                        <p className="font-display text-base font-medium text-text transition-colors group-hover:text-accent">
                          {item.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                          {item.summary}
                        </p>
                      </div>
                      <ArrowUpRight
                        aria-hidden
                        className="mt-1 size-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/services/web-development/"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-accent-data hover:underline"
            >
              <span>View full Web Development practice</span>
              <ArrowUpRight aria-hidden className="size-3.5" />
            </Link>
          </nav>
        </div>
      </section>
    </article>
  );
}
