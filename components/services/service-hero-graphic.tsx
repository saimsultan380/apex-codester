import Image from "next/image";
import type { ServiceGroup } from "@/content/services";

export const serviceGroupHeroGrid = "grid items-center gap-10 pb-16 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:pb-24";

export function ServiceHeroGraphic({ slug, src = `/services/${slug}.webp`, compact = false }: {
  slug: ServiceGroup["slug"];
  src?: string;
  compact?: boolean;
}) {
  return (
    <Image
      src={src}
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
