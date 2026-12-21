"use client";

import { projects, workFilters, type WorkFilter } from "@/content/home";
import { cx } from "@/lib/cx";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function WorkIndex() {
  const [filter, setFilter] = useState<WorkFilter>("All");
  const visible = projects.filter((project) => filter === "All" || project.category === filter);

  return (
    <div className="px-5 pb-24 md:px-10">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {workFilters.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={cx(
                "h-10 rounded-full border px-4 text-sm",
                filter === item ? "border-accent bg-accent text-white" : "border-border text-muted",
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visible.length === 0 ? <p className="text-muted">No projects in this group yet.</p> : null}
          {visible.map((project) => (
            <article key={project.id} data-cursor="view" className="overflow-hidden rounded-3xl border border-border bg-surface-1">
              <div className="relative h-52 bg-bg">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.client} website`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                ) : null}
              </div>
              <div className="flex flex-col justify-between p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-muted">{project.category}</p>
                <h2 className="mt-6 font-display text-4xl tracking-[-0.04em]">{project.client}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>
                <p className="mt-3 text-sm text-text">
                  {project.industry}
                  {project.place ? ` · ${project.place}` : ""}
                </p>
                <div className="mt-8 flex flex-wrap gap-4 text-sm">
                  <a href={project.url} target="_blank" rel="noreferrer" className="hover:text-accent">
                    Visit site
                  </a>
                  <Link href={project.href} className="text-muted hover:text-text">
                    Project page
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
