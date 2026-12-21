"use client";

import { stackSection } from "@/content/home";
import { cx } from "@/lib/cx";
import Link from "next/link";

interface MarqueeItem {
  name: string;
  tag: string;
  src?: string;
  accent?: string;
}

const ROW_ONE: MarqueeItem[] = [
  { name: "Next.js", tag: "Framework", src: "/tech/nextjs-white.svg" },
  { name: "React", tag: "Interface", src: "/tech/react.svg" },
  { name: "TypeScript", tag: "Type Safety", src: "/tech/typescript.svg" },
  { name: "Tailwind CSS", tag: "Design System", src: "/tech/tailwind.svg" },
  { name: "Custom Web & SaaS", tag: "Engineering", src: "/tech/custom.svg" },
  { name: "JavaScript", tag: "Runtime", src: "/tech/javascript.svg" },
  { name: "HTML5", tag: "Semantics", src: "/tech/html5.svg" },
  { name: "CSS3", tag: "Layout", src: "/tech/css3.svg" },
  { name: "Android", tag: "Mobile Apps", src: "/tech/android.svg" },
];

const ROW_TWO: MarqueeItem[] = [
  { name: "Node.js", tag: "Backend", src: "/tech/nodejs.svg" },
  { name: "Supabase", tag: "Database & Auth", src: "/tech/supabase.svg" },
  { name: "Firebase", tag: "Realtime", src: "/tech/firebase.svg" },
  { name: "Vercel", tag: "Edge Cloud", src: "/tech/vercel-white.svg" },
  { name: "PHP", tag: "Server", src: "/tech/php.svg" },
  { name: "API & Webhooks", tag: "Integration", accent: "bg-accent" },
  { name: "CRM Automation", tag: "Workflows", accent: "bg-accent-data" },
  { name: "Cloud Architecture", tag: "Scale", accent: "bg-[#9E92FF]" },
];

const ROW_THREE: MarqueeItem[] = [
  { name: "Shopify Plus", tag: "Commerce", src: "/tech/shopify.svg" },
  { name: "WordPress", tag: "CMS", src: "/tech/wordpress.svg" },
  { name: "Stripe", tag: "Payments", src: "/tech/stripe.svg" },
  { name: "Google Ads", tag: "Paid Search", src: "/tech/googleads.svg" },
  { name: "Meta Ads", tag: "Paid Social", src: "/tech/meta.svg" },
  { name: "Google Analytics", tag: "Telemetry", src: "/tech/googleanalytics.svg" },
  { name: "Technical SEO & GEO", tag: "Organic Growth", accent: "bg-accent-data" },
  { name: "Conversion Copy", tag: "Content", accent: "bg-amber-400" },
];

function MarqueeRow({
  items,
  trackClass,
}: {
  items: MarqueeItem[];
  trackClass: string;
}) {
  const doubled = [...items, ...items];

  return (
    <div
      className="marquee relative overflow-hidden py-1.5"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
      }}
    >
      <ul className={cx(trackClass, "items-center gap-3.5 pr-3.5")}>
        {doubled.map((item, idx) => (
          <li
            key={`${item.name}-${idx}`}
            aria-hidden={idx >= items.length}
            className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-surface-1/90 px-4 py-3 shadow-[inset_0_1px_0_var(--highlight)] transition-colors duration-200 hover:border-white/25 hover:bg-surface-2"
          >
            {item.src ? (
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#07080b]/80 p-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.name}
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              </span>
            ) : (
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#07080b]/80">
                <span className={cx("h-2.5 w-2.5 rounded-full", item.accent ?? "bg-accent")} />
              </span>
            )}
            <p className="font-display text-sm font-medium whitespace-nowrap text-text">
              {item.name}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function IconCloud() {
  return (
    <section
      id={stackSection.id}
      className="border-y border-border py-24 md:py-28 overflow-hidden"
      aria-labelledby="stack-title"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent-data">
              {stackSection.eyebrow}
            </p>
            <h2
              id="stack-title"
              className="mt-3 max-w-[16ch] font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.96] tracking-[-0.045em] text-text"
            >
              What the work is{" "}
              <span className="font-serif font-normal italic text-brand-gradient">
                built on.
              </span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-sm leading-relaxed text-muted md:text-base">
              {stackSection.lede}
            </p>
            <Link
              href="/services"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-accent-data hover:underline"
            >
              <span>See all capabilities</span>
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 3 Smooth Opposite-Direction Marquee Rows */}
      <div className="mt-12 space-y-3.5">
        <MarqueeRow items={ROW_ONE} trackClass="marquee-track" />
        <MarqueeRow items={ROW_TWO} trackClass="marquee-track-reverse" />
        <MarqueeRow items={ROW_THREE} trackClass="marquee-track-slow" />
      </div>
    </section>
  );
}
