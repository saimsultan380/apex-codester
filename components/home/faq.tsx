import { faqSection } from "@/content/home";

export function Faq() {
  return (
    <section id="faq" className="px-5 py-24 md:px-10" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <h2 id="faq-title" className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.045em]">
          {faqSection.title}
        </h2>
        <div className="border-t border-border">
          {faqSection.items.map((item) => (
            <details key={item.q} className="group border-b border-border">
              <summary className="cursor-pointer list-none py-5 font-display text-xl tracking-[-0.03em] [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-6">
                  {item.q}
                  <span className="text-muted transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
