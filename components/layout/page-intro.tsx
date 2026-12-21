import Link from "next/link";

export function PageIntro({
  eyebrow,
  title,
  lede,
  crumb,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  crumb?: { label: string; href: string };
}) {
  return (
    <header className="px-5 pt-36 pb-12 md:px-10 md:pt-40">
      <div className="mx-auto max-w-[1440px]">
        {crumb ? (
          <p className="text-sm text-muted">
            <Link href={crumb.href} className="hover:text-text">
              {crumb.label}
            </Link>
            <span className="mx-2">/</span>
            <span>{eyebrow}</span>
          </p>
        ) : (
          <p className="text-xs uppercase tracking-[0.18em] text-muted">{eyebrow}</p>
        )}
        <h1 className="mt-4 max-w-[14ch] font-display text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] tracking-[-0.045em]">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{lede}</p>
      </div>
    </header>
  );
}
