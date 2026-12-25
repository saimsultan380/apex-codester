import { ButtonLink } from "@/components/ui/button-link";
import type { ServiceGroup } from "@/content/services";
import { Plus } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { ServiceHeroGraphic, serviceGroupHeroGrid } from "./service-hero-graphic";

export const seoArticle = "mx-auto max-w-[1360px] px-5 pt-28 pb-16 md:px-10 md:pt-36";
export const seoHeading = "text-balance font-display text-3xl leading-[1.08] tracking-[-0.045em] md:text-5xl";
export const seoEyebrow = "text-xs font-medium uppercase tracking-[0.16em] text-accent-data";

export function SeoServiceHero({
  breadcrumbs, title, accent, description, image, action, scopeLabel, group,
}: {
  breadcrumbs: ReactNode;
  title: string;
  accent: string;
  description: string;
  image: string;
  action: string;
  scopeLabel: string;
  group?: ServiceGroup["slug"];
}) {
  return (
    <header className={group ? serviceGroupHeroGrid : "grid items-center gap-9 pb-14 lg:grid-cols-[1.22fr_1fr] lg:gap-14 lg:pb-20"}>
      <div className="min-w-0">
        {breadcrumbs}
        <h1 className="text-balance font-display text-[clamp(2.25rem,4.45vw,4.5rem)] leading-[1.04] tracking-[-0.05em]">
          {title} <span className="font-serif font-normal italic text-brand-gradient">{accent}</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{description}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href="/contact/" variant="contrast">{action}</ButtonLink>
          <ButtonLink href="#scope" variant="glass">{scopeLabel}</ButtonLink>
        </div>
      </div>
      {group ? (
        <ServiceHeroGraphic slug={group} src={image} />
      ) : (
        <Image
          src={image}
          width={1200}
          height={800}
          alt=""
          loading="eager"
          sizes="(max-width: 510px) 92vw, 460px"
          className="mx-auto h-auto w-full max-w-[460px] rounded-3xl border border-border shadow-xl shadow-black/10"
        />
      )}
    </header>
  );
}

export function SeoServiceFaq({ title, questions }: {
  title: string;
  questions: readonly (readonly [string, string])[];
}) {
  return (
    <section className="grid gap-7 border-t border-border py-14 md:grid-cols-[0.85fr_1.15fr] md:gap-12 md:py-20">
      <h2 className={seoHeading}>{title}</h2>
      <div className="divide-y divide-border border-y border-border">
        {questions.map(([question, answer]) => (
          <details key={question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
              {question}
              <Plus aria-hidden className="size-5 shrink-0 text-accent transition-transform group-open:rotate-45" />
            </summary>
            <p className="mt-3 max-w-xl leading-relaxed text-muted">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
