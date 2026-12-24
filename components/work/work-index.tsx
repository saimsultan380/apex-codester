"use client";

import { ProjectGallery } from "@/components/work/project-gallery";
import { projects, workFilters, type WorkFilter } from "@/content/home";
import { projectGalleries } from "@/content/project-galleries";
import { cx } from "@/lib/cx";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const availableFilters = workFilters.filter((item) =>
  item === "All" || projects.some((project) => project.category === item),
);
export function WorkIndex() {
  const [filter, setFilter] = useState<WorkFilter>("All");
  const visible = projects.filter((project) => filter === "All" || project.category === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {availableFilters.map((item) => (
          <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}
            className={cx("h-10 rounded-full border px-4 text-sm", filter === item
              ? "border-accent bg-accent text-white"
              : "border-border bg-surface-1 text-muted hover:border-accent hover:text-accent")}>
            {item}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{visible.length} {visible.length === 1 ? "project" : "projects"}</p>
      <div className="mt-8 grid items-start gap-5 md:grid-cols-2 md:gap-7">
        {visible.map((project) => {
          const gallery = projectGalleries[project.id];
          return (
            <article key={project.id} className="min-w-0 rounded-3xl border border-border bg-surface-1 p-4 shadow-[inset_0_1px_0_var(--highlight)] sm:p-6">
              {gallery ? (
                <ProjectGallery images={gallery} client={project.client} />
              ) : project.image ? (
                <div className="relative aspect-[2/1] overflow-hidden rounded-2xl border border-border bg-surface-2">
                  <Image src={project.image} alt={`${project.client} website`} fill sizes="(min-width: 768px) 46vw, 92vw" className="object-contain" />
                </div>
              ) : null}
              <div className={cx("px-1", (gallery || project.image) && "pt-5")}>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-accent-data">
                  {project.industry}{project.place ? ` · ${project.place}` : ""}
                </p>
                <h3 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.65rem)] leading-tight tracking-[-0.04em]">
                  <Link href={project.href} className="hover:text-accent">{project.client}</Link>
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-border pt-4 text-sm">
                  <Link href={project.href} aria-label={`View project page for ${project.client}`} className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline">
                    Project page <ArrowUpRight aria-hidden className="size-4" />
                  </Link>
                  <a href={project.url} aria-label={`Visit ${project.client} website`} target="_blank" rel="noreferrer" className="text-muted hover:text-accent">
                    Visit live site
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
