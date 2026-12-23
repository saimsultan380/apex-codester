import { cx } from "@/lib/cx";
import Image from "next/image";

const lightLogos: Record<string, string> = {
  "/tech/nextjs-white.svg": "/tech/nextjs.svg",
  "/tech/vercel-white.svg": "/tech/vercel.svg",
  "/tech/custom.svg": "/tech/custom-light.svg",
};

export function TechLogo({ src, alt, size = 18 }: { src: string; alt: string; size?: number }) {
  const lightSrc = lightLogos[src];

  return (
    <>
      <Image
        src={src}
        alt={alt}
        width={size}
        height={size}
        className={cx("shrink-0 object-contain", lightSrc && "tech-logo-dark")}
      />
      {lightSrc && (
        <Image
          src={lightSrc}
          alt={alt}
          width={size}
          height={size}
          className="tech-logo-light shrink-0 object-contain"
        />
      )}
    </>
  );
}
