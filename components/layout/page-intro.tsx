import Link from "next/link";

function splitAccentTitle(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length < 2) {
    return { lead: "", accent: title };
  }
  const accent = words.pop() ?? "";
  return { lead: words.join(" "), accent };
}

export function PageIntro({
  eyebrow,
  title,
  accent,
  lede,
  crumb,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  lede: string;
  crumb?: { label: string; href: string };
}) {
  const resolved = accent ? { lead: title, accent } : splitAccentTitle(title);

  return (
    <header className="px-5 pt-32 pb-12 md:px-10 md:pt-40">
      <div className="mx-auto max-w-[1440px]">
        {crumb ? (
          <p className="text-sm text-muted">
            <Link href={crumb.href} className="hover:text-text">
              {crumb.label}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-accent-data">{eyebrow}</span>
          </p>
        ) : (
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent-data">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-4 max-w-[14ch] font-display text-[clamp(2.6rem,6.4vw,5.8rem)] leading-[0.98] tracking-[-0.045em] text-text">
          {resolved.lead ? `${resolved.lead} ` : null}
          <span className="inline-block font-serif font-normal italic leading-[1.08] tracking-[-0.01em] text-brand-gradient">
            {resolved.accent}
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
          {lede}
        </p>
      </div>
    </header>
  );
}
