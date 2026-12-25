"use client";

import type { ProjectImage } from "@/content/project-galleries";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

const iconButton = "inline-grid size-10 shrink-0 place-items-center rounded-full border border-border bg-surface-1 transition-colors hover:border-accent hover:text-accent";

export function ProjectGallery({ images, client, layout = "compact" }: {
  images: ProjectImage[];
  client: string;
  layout?: "compact" | "editorial";
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const selected = images[current];
  if (!selected) return null;

  function move(direction: number) {
    setCurrent((index) => (index + direction + images.length) % images.length);
  }

  return (
    <div className={layout === "compact" ? "min-w-0 rounded-2xl border border-border bg-surface-2 p-2.5 sm:p-4" : "min-w-0"}>
      {layout === "editorial" ? (
        <div className="grid items-start gap-3 sm:grid-cols-2 md:gap-4" role="group" aria-label={`${client} screenshots`}>
          {images.map((item, index) => {
            const fullWidth = index % 3 === 0 || (index % 3 === 1 && index === images.length - 1);
            return (
              <button
                key={item.src}
                type="button"
                aria-label={`Enlarge ${client} screenshot — ${item.title}`}
                onClick={() => {
                  setCurrent(index);
                  dialog.current?.showModal();
                }}
                className={`group relative block min-w-0 cursor-zoom-in overflow-hidden rounded-xl border border-border focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:rounded-2xl ${fullWidth ? "sm:col-span-2" : ""}`}
              >
                <Image
                  src={item.src}
                  width={item.width}
                  height={item.height}
                  alt=""
                  sizes={fullWidth
                    ? "(min-width: 1520px) 1440px, 95vw"
                    : "(min-width: 1520px) 712px, (min-width: 640px) 48vw, 95vw"}
                  className="block h-auto w-full"
                />
                <span className={`${iconButton} pointer-events-none absolute right-2 bottom-2 shadow-md group-hover:border-accent group-hover:text-accent`}>
                  <Maximize2 aria-hidden className="size-4" />
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <>
          <div className="overflow-hidden rounded-xl border border-border bg-surface-1">
            <div className="border-b border-border px-3 py-2.5 sm:px-4">
              <p className="min-w-0 text-sm font-medium" aria-live="polite">
                {selected.title} <span className="ml-1 whitespace-nowrap text-xs font-normal text-muted">{current + 1} / {images.length}</span>
              </p>
            </div>
            <button type="button"
              aria-label={`Enlarge ${client} screenshot — ${selected.title}`}
              onClick={() => dialog.current?.showModal()}
              className="group relative block aspect-[2/1] w-full cursor-zoom-in bg-bg">
              <Image src={selected.src} alt="" fill sizes="(min-width: 768px) 46vw, 92vw" className="object-contain" />
              <span className={`${iconButton} pointer-events-none absolute right-2 bottom-2 shadow-md group-hover:border-accent group-hover:text-accent`}>
                <Maximize2 aria-hidden className="size-4" />
              </span>
            </button>
          </div>

          <div className={`mt-3 grid gap-2 ${images.length === 6 ? "grid-cols-3" : "grid-cols-4"}`} role="group" aria-label={`${client} screenshots`}>
            {images.map((item, index) => (
              <button key={item.src} type="button" aria-pressed={current === index}
                onClick={() => setCurrent(index)}
                className="group min-w-0 rounded-lg border border-border bg-surface-1 p-1 text-left transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:ring-1 aria-pressed:ring-accent">
                <span className="relative block aspect-[2/1] overflow-hidden rounded-md bg-bg">
                  <Image src={item.src} alt="" fill sizes={images.length === 6 ? "(min-width: 768px) 15vw, 30vw" : "(min-width: 768px) 11vw, 22vw"} className="object-contain" />
                </span>
                <span className="sr-only">{item.title}</span>
              </button>
            ))}
          </div>
        </>
      )}

      <dialog
        ref={dialog}
        aria-label={`${client} image viewer`}
        data-lenis-prevent
        className="m-auto max-h-[92dvh] w-[94vw] max-w-[1600px] overflow-auto rounded-2xl border border-border bg-surface-1 p-3 text-text shadow-2xl backdrop:bg-black/75 sm:p-5"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-xl tracking-tight">{client}</p>
            <p className="mt-1 text-sm text-muted" aria-live="polite">{selected.title} · {current + 1} of {images.length}</p>
          </div>
          <button type="button" aria-label="Close image viewer" onClick={() => dialog.current?.close()} className={iconButton} autoFocus>
            <X aria-hidden className="size-4" />
          </button>
        </div>
        <Image src={selected.src} width={selected.width} height={selected.height} alt={`${client} — ${selected.title}`}
          sizes="94vw" className="mx-auto max-h-[68dvh] w-full rounded-lg bg-bg object-contain" />
        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex gap-2">
            <button type="button" aria-label="Previous screenshot" onClick={() => move(-1)} className={iconButton}><ArrowLeft aria-hidden className="size-4" /></button>
            <button type="button" aria-label="Next screenshot" onClick={() => move(1)} className={iconButton}><ArrowRight aria-hidden className="size-4" /></button>
          </div>
          <a href={selected.src} target="_blank" rel="noreferrer" className="text-sm font-medium text-accent hover:underline">Open full resolution</a>
        </div>
      </dialog>
    </div>
  );
}
