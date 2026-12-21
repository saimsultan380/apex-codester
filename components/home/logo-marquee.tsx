import { clients } from "@/content/home";

export function LogoMarquee() {
  const row = [...clients.logos, ...clients.logos];

  return (
    <section id="clients" aria-label={clients.label} className="border-y border-border">
      <div className="marquee overflow-hidden">
        <ul className="marquee-track items-center gap-16 py-8">
          {row.map((logo, index) => (
            <li
              key={`${logo}-${index}`}
              className="font-display text-sm tracking-[0.22em] whitespace-nowrap text-muted uppercase"
              aria-hidden={index >= clients.logos.length}
            >
              {logo}
            </li>
          ))}
        </ul>
      </div>
      <p className="sr-only">{clients.note}</p>
    </section>
  );
}
