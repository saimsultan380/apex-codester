import Image from "next/image";
import type { ServiceGroup } from "@/content/services";

export function ServiceHeroGraphic({ slug, compact = false }: {
  slug: ServiceGroup["slug"];
  compact?: boolean;
}) {
  return (
    <Image
      src={`/services/${slug}.webp`}
      width={508}
      height={508}
      alt=""
      unoptimized
      loading={compact ? "lazy" : "eager"}
      className={compact
        ? "size-20 rounded-2xl transition-transform duration-500 motion-safe:group-hover:-rotate-6 sm:size-24"
        : "mx-auto aspect-square w-[90%] max-w-[458px] rounded-[2rem] shadow-[0_22px_60px_-25px_rgba(56,42,118,0.35)]"}
    />
  );
}
