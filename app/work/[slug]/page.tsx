import { breadcrumbSchema, pageMetadata, serializeSchema } from "@/lib/seo";
import { PageIntro } from "@/components/layout/page-intro";
import { ButtonLink } from "@/components/ui/button-link";
import { getCase, getNextCase, cases } from "@/content/cases";
import type { Metadata } from "next";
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
  return pageMetadata(item.href, `${item.client} Project`, item.summary, item.image || undefined);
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
          <p className="mt-12 max-w-2xl text-lg text-muted">
            This page names the live site. A written case, with the challenge, the build, and the results, is not published yet.
          </p>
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
            <p className="mt-16 border-t border-border pt-8 text-sm">
              <Link href={next.href} className="hover:text-accent">
                Next: {next.client}
              </Link>
            </p>
          ) : null}
        </div>
      </div>
    </>
  );
}
