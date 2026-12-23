import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import type { ServiceGroup, ServiceItem } from "@/content/services";

export type Guides = Partial<Record<ServiceGroup["slug"] | ServiceItem["slug"], ReactNode>>;

export function Story({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-border py-12 md:py-16 lg:grid-cols-[2fr_3fr] lg:gap-16">
      <h2 className="max-w-[19ch] text-balance font-display text-3xl leading-[1.1] tracking-[-0.04em] md:text-4xl">{title}</h2>
      <div className="max-w-[66ch] space-y-5 text-base leading-8 text-muted md:text-lg md:leading-8 [&_strong]:font-medium [&_strong]:text-text">{children}</div>
    </section>
  );
}

export function Matrix({ title, columns, rows }: {
  title: string;
  columns: [string, string, string];
  rows: [string, string, string][];
}) {
  return (
    <section className="my-8 rounded-3xl border border-border bg-surface-1 p-6 md:p-10">
      <h2 className="mb-7 font-display text-2xl tracking-tight md:text-3xl">{title}</h2>
      <div className="hidden grid-cols-[1fr_2fr_2fr] gap-8 pb-4 text-sm font-medium text-accent-data md:grid">
        {columns.map((label) => <span key={label}>{label}</span>)}
      </div>
      {rows.map(([label, first, second]) => (
        <div key={label} className="grid gap-3 border-t border-border py-5 leading-relaxed md:grid-cols-[1fr_2fr_2fr] md:gap-8">
          <h3 className="font-medium">{label}</h3>
          {[first, second].map((text, index) => (
            <p key={text} className="text-muted">
              <span className="block text-sm font-medium text-accent-data md:hidden">{columns[index + 1]}</span>
              {text}
            </p>
          ))}
        </div>
      ))}
    </section>
  );
}

export function Pathway({ title, stages }: {
  title: string;
  stages: [string, string][];
}) {
  return (
    <figure className="my-8 rounded-3xl bg-surface-2 p-6 md:p-10">
      <figcaption className="mb-7 font-display text-2xl tracking-tight md:text-3xl">{title}</figcaption>
      <ol className="flex flex-col gap-4 lg:flex-row">
        {stages.map(([label, detail], index) => (
          <li key={label} className="flex flex-1 flex-col items-center gap-4 lg:flex-row">
            <div className="w-full flex-1 self-stretch rounded-2xl border border-border bg-surface-1 p-5">
              <strong className="font-medium text-accent">{label}</strong>
              <p className="mt-2 leading-relaxed text-muted">{detail}</p>
            </div>
            {index < stages.length - 1 && <>
              <ArrowRight aria-hidden className="hidden shrink-0 text-muted lg:block" />
              <ArrowDown aria-hidden className="text-muted lg:hidden" />
            </>}
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function Sample({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="my-8 rounded-3xl bg-surface-2 p-6 md:p-12">
      <h2 className="mb-6 text-sm font-medium uppercase tracking-[0.13em] text-accent-data">{title}</h2>
      <div className="max-w-4xl space-y-5 text-lg leading-relaxed [&_blockquote]:font-serif [&_blockquote]:text-3xl [&_blockquote]:leading-tight md:[&_blockquote]:text-4xl">{children}</div>
    </section>
  );
}

export function NextStep({ href, children }: { href: string; children: string }) {
  return <Link className="inline-flex items-center gap-2 text-base font-medium text-accent hover:underline" href={href}>
    {children}<ArrowUpRight aria-hidden className="size-4 shrink-0" />
  </Link>;
}
