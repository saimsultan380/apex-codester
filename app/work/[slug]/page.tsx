import { ProjectGallery } from "@/components/work/project-gallery";
import { projectGalleries } from "@/content/project-galleries";
import { breadcrumbSchema, pageMetadata, serializeSchema } from "@/lib/seo";
import { PageIntro } from "@/components/layout/page-intro";
import { ButtonLink } from "@/components/ui/button-link";
import { getCase, getNextCase, cases } from "@/content/cases";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return cases.map((item) => ({
    slug: item.href.split("/")[2],
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) notFound();
  return pageMetadata(item.href, `${item.client} Project`, item.summary, projectGalleries[item.id]?.[0]?.src ?? (item.image || undefined));
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) notFound();
  const next = getNextCase(slug);
  const nextPreview = next ? projectGalleries[next.id]?.[0] : undefined;
  const gallery = projectGalleries[item.id];
  const host = item.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: serializeSchema(breadcrumbSchema([
          { name: "Work", path: "/work/" },
          { name: item.client, path: item.href },
        ])),
      }} />
      <PageIntro
        eyebrow={item.category}
        title={item.client}
        lede={item.summary}
        crumb={{ label: "Work", href: "/work/" }}
      />
      <div className="px-5 pb-24 md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <dl className="grid gap-6 border-y border-border py-8 sm:grid-cols-3">
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-muted">Field</dt>
              <dd className="mt-2 text-lg">{item.industry}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-muted">Place</dt>
              <dd className="mt-2 text-lg">{item.place || "Not listed"}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-muted">Live site</dt>
              <dd className="mt-2 text-lg">
                <a href={item.url} target="_blank" rel="noreferrer" className="hover:text-accent">
                  {host}
                </a>
              </dd>
            </div>
          </dl>
          {gallery ? (
            <section className="mt-10" aria-labelledby="project-gallery-title">
              <h2 id="project-gallery-title" className="mb-5 font-display text-3xl tracking-tight md:text-4xl">Project gallery</h2>
              <ProjectGallery images={gallery} client={item.client} layout="editorial" />
            </section>
          ) : (
            <p className="mt-12 max-w-2xl text-lg text-muted">Visit the live site to explore this project.</p>
          )}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center rounded-full bg-accent px-6 text-sm font-medium text-white"
            >
              Visit site
            </a>
            <ButtonLink href="/contact/" variant="secondary">
              Start a brief
            </ButtonLink>
          </div>
          {next ? (
            <section className="mt-16 border-t border-border pt-8 md:mt-24 md:pt-10" aria-labelledby="next-project-title">
              <Link href={next.href} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Next project</p>
                    <h2 id="next-project-title" className="mt-2 font-display text-3xl tracking-tight group-hover:text-accent md:text-5xl">{next.client}</h2>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-1 px-4 py-2.5 text-sm font-medium transition-colors group-hover:border-accent group-hover:text-accent">
                    View project <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </div>
                {nextPreview && (
                  <div className="mt-5 overflow-hidden rounded-xl border border-border md:rounded-2xl">
                    <Image
                      src={nextPreview.src}
                      width={nextPreview.width}
                      height={nextPreview.height}
                      alt={`${next.client} website homepage`}
                      sizes="(min-width: 1520px) 1440px, 95vw"
                      className="block h-auto w-full"
                    />
                  </div>
                )}
              </Link>
            </section>
          ) : null}
        </div>
      </div>
    </>
  );
}
