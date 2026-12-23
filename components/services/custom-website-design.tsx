import { ButtonLink } from "@/components/ui/button-link";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  FileCheck2,
  Layers,
  MousePointerClick,
  Plus,
  SearchCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const customDesign = {
  slug: "custom-website-design",
  title: "Custom Website Design for Growing Businesses | Apex Codester",
  description:
    "Get a custom website designed around your brand, buyers and goals. Explore UX design, responsive layouts and Figma handoff. Request a tailored project quote.",
  headline:
    "Custom Website Design for Businesses Ready to Turn More Visits Into Enquiries",
  image: "/services/custom-website-design.webp",
} as const;

const services = [
  {
    num: "01",
    name: "Website strategy & sitemap",
    detail:
      "Map priority audiences, page types and the routes from discovery to enquiry.",
  },
  {
    num: "02",
    name: "UX wireframes & prototypes",
    detail:
      "Try navigation, page structure and form flows in a clickable Figma prototype.",
  },
  {
    num: "03",
    name: "Custom UI & design systems",
    detail:
      "Define typography, color and reusable components that fit your brand and content.",
  },
  {
    num: "04",
    name: "Responsive website design",
    detail:
      "Design layouts for phones and desktops. Specify how menus, grids and forms behave between widths.",
    href: "/services/responsive-web-design/",
  },
  {
    num: "05",
    name: "Service & landing page design",
    detail:
      "Put the offer, relevant work and a clear next step where buyers need them.",
  },
  {
    num: "06",
    name: "Figma handoff & development",
    detail:
      "Give developers responsive layouts, assets and interaction states. Add implementation if needed.",
    href: "/services/web-development/",
  },
] as const;

const reasons = [
  {
    icon: Layers,
    tag: "Content-First UX",
    name: "Your real content drives the layout",
    detail:
      "We build prototypes with your actual service descriptions, project proof and buyer objections—never generic placeholder boxes that break once real copy goes in.",
  },
  {
    icon: MousePointerClick,
    tag: "Zero-Surprise Sign-Off",
    name: "Test every journey before code begins",
    detail:
      "Click through navigation, mobile menus and enquiry flows inside an interactive Figma prototype while changes take minutes instead of developer sprints.",
  },
  {
    icon: SearchCheck,
    tag: "CMS & SEO Ready",
    name: "Structured for your editors and search",
    detail:
      "Every template is mapped to reusable CMS sections, clean heading hierarchy and a URL redirect plan so rankings and team autonomy stay intact.",
  },
] as const;

const comparison = [
  [
    "Buyer journey",
    "Pre-made theme blocks forced around your offer",
    "Page flows architected around how your buyers evaluate & enquire",
  ],
  [
    "Approval process",
    "Static screenshots or surprises during staging",
    "Interactive desktop & mobile Figma prototype approved pre-build",
  ],
  [
    "Post-launch editing",
    "Fragile page-builder layouts easy to break",
    "Documented component system mapped cleanly to your CMS",
  ],
] as const;

const stages = [
  {
    step: "Phase 01",
    name: "Discover & Scope",
    detail:
      "Align on target buyers, commercial goals, page count and the exact action each priority page must earn.",
    artifact: "Approved Sitemap & Page Brief",
  },
  {
    step: "Phase 02",
    name: "Map & Wireframe",
    detail:
      "Structure information hierarchy, section order and conversion paths before introducing color or visual polish.",
    artifact: "Clickable UX Wireframes",
  },
  {
    step: "Phase 03",
    name: "Visual UI & Prototype",
    detail:
      "Apply brand typography, responsive breakpoints, focus states and form feedback across desktop and mobile views.",
    artifact: "Interactive Figma Design System",
  },
  {
    step: "Phase 04",
    name: "Handoff or Full Build",
    detail:
      "Deliver annotated specs and assets to your engineers—or let our team build, QA on staging and launch it end-to-end.",
    artifact: "Dev-Ready Figma or Live Staging",
  },
] as const;

const faqs = [
  [
    "What is included in custom website design?",
    "Scope can include discovery, a sitemap, wireframes, responsive UI, a clickable prototype and developer handoff. The proposal names the page types and deliverables included.",
  ],
  [
    "How much does custom web design cost?",
    "We quote after reviewing the number of unique layouts, copy and imagery needs, and any development, CMS or integration work. Share your current URL, key pages and budget range for a scoped estimate.",
  ],
  [
    "How long will my website design take?",
    "We confirm the schedule once we know how many page types need design and who will approve the work. Copy, photography and feedback dates help determine the launch window.",
  ],
  [
    "Can our developer build from your Figma files?",
    "Yes. We can work with your developer and provide annotated layouts, reusable components, assets and interaction states. We can also quote separately for development.",
  ],
  [
    "Can you redesign our site and keep important URLs?",
    "Yes. We identify the pages you need to retain, map changed URLs to relevant destinations and include redirect checks in the launch plan when implementation is in scope.",
  ],
  [
    "Do you design for WordPress or another CMS?",
    "Yes. We agree on the editing workflow early so the templates fit the CMS and your team knows which sections it can update.",
  ],
  [
    "Who writes the copy and supplies the images?",
    "We can design around approved materials you provide or scope copywriting and asset sourcing separately. We flag missing content early so it can be ready for review.",
  ],
  [
    "How do you account for accessibility and mobile use?",
    "We design for clear hierarchy, readable contrast, visible focus and usable controls. If we build the site, we agree on device, keyboard and accessibility checks for the launch review.",
  ],
] as const;

const briefChecklist = [
  [
    "01",
    "Your current URL & bottleneck",
    "Tell us what feels outdated, where visitors drop off, or what is hard for your team to edit today.",
  ],
  [
    "02",
    "Priority page types",
    "List the core templates you need—such as homepage, service pages, case studies, pricing or booking.",
  ],
  [
    "03",
    "Launch window & build preference",
    "Let us know your target date and whether you need Figma handoff only or full design-and-build.",
  ],
] as const;

const relatedWebServices = [
  {
    label: "WordPress Development",
    summary: "Turn approved layouts into an editable WordPress CMS.",
    href: "/services/wordpress-development/",
  },
  {
    label: "Responsive Web Design",
    summary: "Fluid mobile, tablet and desktop breakpoint engineering.",
    href: "/services/responsive-web-design/",
  },
  {
    label: "Website Redesign",
    summary: "Modernize an existing site while protecting SEO equity.",
    href: "/services/website-redesign/",
  },
  {
    label: "Website Maintenance",
    summary: "Ongoing updates, speed checks and post-launch care.",
    href: "/services/website-maintenance/",
  },
] as const;

const eyebrow =
  "text-xs font-medium uppercase tracking-[0.18em] text-accent-data";
const heading =
  "max-w-3xl text-balance font-display text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.06] tracking-[-0.04em] text-text";

export function CustomWebsiteDesign({
  breadcrumbs,
}: {
  breadcrumbs: React.ReactNode;
}) {
  return (
    <article className="mx-auto max-w-[1360px] px-5 pt-28 pb-16 md:px-10 md:pt-36">
      {/* HERO */}
      <header className="grid items-center gap-10 pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:pb-24">
        <div className="min-w-0">
          {breadcrumbs}
          <h1 className="font-display text-[clamp(2.3rem,4.4vw,4.35rem)] leading-[1.04] tracking-[-0.045em] text-balance text-text">
            Custom Website Design for Businesses Ready to Turn More{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              Visits Into Enquiries.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            Give buyers a clear path from your homepage to a quote, booking or
            demo. We design the journey around your real offer, review it with
            you in Figma and prepare every state for clean development.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact/" variant="contrast">
              Request a design quote
            </ButtonLink>
            <ButtonLink href="#scope" variant="glass">
              Explore design services
            </ButtonLink>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6 text-xs font-medium text-muted sm:text-sm">
            {[
              "Clickable Figma prototypes",
              "Mobile & desktop systems",
              "Dev-ready specs or full build",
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
                "radial-gradient(circle, rgba(109,94,248,0.2), transparent 70%)",
            }}
          />
          <Image
            src={customDesign.image}
            width={1000}
            height={1000}
            alt="Violet glass desktop and phone showing the same responsive website design"
            sizes="(max-width: 539px) 88vw, 470px"
            loading="eager"
            className="h-auto w-full rounded-3xl border border-border bg-surface-1 shadow-xl shadow-black/15"
          />
        </div>
      </header>

      {/* 1. SCOPE / SERVICES BENTO */}
      <section
        id="scope"
        className="scroll-mt-24 border-t border-border py-16 md:py-24"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={eyebrow}>What We Design</p>
            <h2 className={`mt-3 ${heading}`}>
              Custom web design{" "}
              <span className="font-serif font-normal italic text-brand-gradient">
                deliverables.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted md:text-base">
            Every engagement is scoped around the exact templates, user flows
            and handoff depth your team needs.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((item) => (
            <article
              key={item.num}
              className="group flex flex-col justify-between rounded-3xl border border-border bg-surface-1 p-6 shadow-[inset_0_1px_0_var(--highlight)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/45 md:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.18em] text-muted">
                    {item.num}
                  </span>
                  {"href" in item && item.href ? (
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    />
                  ) : null}
                </div>
                <h3 className="mt-4 font-display text-xl font-medium tracking-tight text-text md:text-2xl">
                  {"href" in item && item.href ? (
                    <Link className="hover:text-accent" href={item.href}>
                      {item.name}
                    </Link>
                  ) : (
                    item.name
                  )}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted md:text-base">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. WHY CHOOSE APEX CODESTER (Pillar Cards + Comparison Table) */}
      <section className="border-t border-border py-16 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={eyebrow}>The Apex Standard</p>
            <h2 className={`mt-3 ${heading}`}>
              Why choose{" "}
              <span className="font-serif font-normal italic text-brand-gradient">
                Apex Codester?
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted md:text-base">
            We design for commercial clarity, fast team editing and clean
            engineering handoff—not dribbble shots that fall apart in production.
          </p>
        </div>

        {/* 3 Value Pillar Cards */}
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <article
                key={reason.name}
                className="flex flex-col justify-between rounded-3xl border border-border bg-surface-1 p-6 shadow-[inset_0_1px_0_var(--highlight)] md:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-11 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="rounded-full border border-border bg-surface-2 px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-muted">
                      {reason.tag}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-medium tracking-tight text-text md:text-2xl">
                    {reason.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                    {reason.detail}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Comparison Matrix: Template Swap vs Apex Custom Design */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-surface-2/70 p-6 md:p-8">
          <div className="hidden grid-cols-[0.9fr_1.1fr_1.2fr] gap-6 border-b border-border pb-4 text-xs font-medium uppercase tracking-[0.16em] text-muted md:grid">
            <span>Dimension</span>
            <span>Typical Theme Swap</span>
            <span className="text-accent-data">Apex Custom Design</span>
          </div>
          <div className="divide-y divide-border">
            {comparison.map(([dimension, typical, apex]) => (
              <div
                key={dimension}
                className="grid gap-3 py-4 first:pt-2 last:pb-0 md:grid-cols-[0.9fr_1.1fr_1.2fr] md:items-center md:gap-6"
              >
                <p className="font-display text-base font-medium text-text">
                  {dimension}
                </p>
                <p className="text-sm text-muted">
                  <span className="mr-2 inline-block text-xs font-medium uppercase tracking-wider text-muted/70 md:hidden">
                    Theme swap:
                  </span>
                  {typical}
                </p>
                <p className="flex items-start gap-2 text-sm font-medium text-text">
                  <CheckCircle2
                    aria-hidden
                    className="mt-0.5 size-4 shrink-0 text-accent-data"
                  />
                  <span>{apex}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FROM PROJECT BRIEF TO APPROVED DESIGN (Split Visual + 4-Gate Sign-Off Timeline) */}
      <section className="border-t border-border py-16 md:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          {/* Left Sticky Visual Column */}
          <div className="lg:sticky lg:top-28">
            <p className={eyebrow}>Design Workflow</p>
            <h2 className={`mt-3 ${heading}`}>
              From project brief to{" "}
              <span className="font-serif font-normal italic text-brand-gradient">
                approved design.
              </span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted md:text-base">
              Four structured review gates keep stakeholders aligned so nothing
              reaches engineering until structure, copy fit and mobile behavior
              are signed off.
            </p>

            <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-surface-1 p-3 shadow-lg shadow-black/10">
              <Image
                src="/services/custom-design-process.webp"
                width={1050}
                height={700}
                alt="Three glass layers showing a webpage evolving from wireframe to finished interface"
                sizes="(max-width: 1023px) 92vw, 540px"
                className="h-auto w-full rounded-2xl"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs text-muted">
                <span className="font-mono uppercase tracking-[0.14em] text-accent-data">
                  Figma Component Pipeline
                </span>
                <span>Wireframe → System → Prototype</span>
              </div>
            </div>
          </div>

          {/* Right 4-Phase Timeline Rail */}
          <ol className="relative space-y-4">
            {stages.map((stage, idx) => (
              <li
                key={stage.step}
                className="group relative overflow-hidden rounded-3xl border border-border bg-surface-1 p-6 shadow-[inset_0_1px_0_var(--highlight)] transition-colors duration-200 hover:border-accent/45 md:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                    <span className="flex size-6 items-center justify-center rounded-full bg-accent/15 text-[0.7rem] text-accent">
                      {idx + 1}
                    </span>
                    {stage.step}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2 px-3 py-1 text-xs font-medium text-text">
                    <FileCheck2
                      aria-hidden
                      className="size-3.5 text-accent-data"
                    />
                    {stage.artifact}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-medium tracking-tight text-text md:text-2xl">
                  {stage.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
                  {stage.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. CASE STUDY PROOF (Archiloom Studio) */}
      <section className="overflow-hidden rounded-3xl border border-border bg-surface-1 shadow-[inset_0_1px_0_var(--highlight)]">
        <div className="grid items-center lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative min-h-[260px] h-full w-full border-b border-border bg-surface-2 lg:min-h-[380px] lg:border-r lg:border-b-0">
            <Image
              src="/work/archiloom-studio.jpg"
              alt="Archiloom Studio custom website design showcase"
              fill
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="object-cover object-top"
            />
          </div>

          <div className="p-6 md:p-10">
            <p className={eyebrow}>Live Case Study</p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.08] tracking-[-0.035em] text-text">
              Show buyers the work behind your offer.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
              Archiloom Studio introduces its architecture services clearly,
              then gives visitors two direct routes: inspect completed projects
              or start a conversation about their own brief.
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-border pt-5 text-sm text-text/90">
              <li className="flex items-start gap-2.5">
                <Check
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-accent-data"
                />
                <span>Help prospects find relevant services and proof fast.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-accent-data"
                />
                <span>Make enquiring or booking effortless from a phone.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-accent-data"
                />
                <span>Give editors reusable layouts for future launches.</span>
              </li>
            </ul>

            <Link
              href="/work/archiloom-studio/"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
            >
              <span>View the Archiloom case study</span>
              <ArrowUpRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FAQS */}
      <section className="grid gap-8 border-t border-border py-16 md:py-24 lg:grid-cols-[0.95fr_1.45fr] lg:gap-14">
        <div>
          <p className={eyebrow}>Questions</p>
          <h2 className={`mt-3 ${heading}`}>
            Custom website design{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              FAQs.
            </span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Clear answers on pricing, Figma deliverables, CMS compatibility and
            URL migration before we scope your build.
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

      {/* 6. PRE-FOOTER BRIEF PREPARATION & RELATED SERVICES (Distinct from Footer CTA!) */}
      <section className="border-t border-border pt-16 md:pt-20">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left: Practical Brief Prep Checklist */}
          <div className="rounded-3xl border border-border bg-surface-1 p-6 shadow-[inset_0_1px_0_var(--highlight)] md:p-9">
            <p className={eyebrow}>Scoping Checklist</p>
            <h2 className="mt-3 font-display text-2xl leading-[1.1] tracking-[-0.035em] text-text md:text-3xl">
              Tell us what your next website needs to do.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
              To get an accurate page count, schedule and fixed estimate on the
              first reply, bring these three details when you reach out below:
            </p>

            <ol className="mt-6 space-y-4 border-t border-border pt-6">
              {briefChecklist.map(([num, title, note]) => (
                <li key={num} className="flex items-start gap-4">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 font-mono text-xs font-semibold text-accent">
                    {num}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-medium text-text">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {note}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface-2 px-4 py-3.5 text-xs sm:text-sm">
              <span className="text-muted">
                Reply within <strong className="text-text">1 business day</strong>{" "}
                with a written scope.
              </span>
              <Link
                href="/contact/"
                className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"
              >
                <span>Open project brief form</span>
                <ArrowUpRight aria-hidden className="size-4" />
              </Link>
            </div>
          </div>

          {/* Right: Sibling Web Engineering Capabilities */}
          <nav
            aria-label="Related web development services"
            className="flex flex-col justify-between rounded-3xl border border-border bg-surface-2/60 p-6 md:p-9"
          >
            <div>
              <p className={eyebrow}>Related Capabilities</p>
              <h2 className="mt-3 font-display text-2xl leading-[1.1] tracking-[-0.035em] text-text">
                Pair design with engineering &amp; care.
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
