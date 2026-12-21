import { recognition } from "@/content/home";
import Award from "lucide-react/icons/award";
import BadgeCheck from "lucide-react/icons/badge-check";
import MessageSquare from "lucide-react/icons/message-square";
import Star from "lucide-react/icons/star";

const marks = [Award, Star, MessageSquare, BadgeCheck];

export function Recognition() {
  return (
    <section className="px-5 py-24 md:px-10" aria-labelledby="recognition-title">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">{recognition.eyebrow}</p>
        <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="recognition-title" className="max-w-[14ch] font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.045em]">
            {recognition.title}
          </h2>
          <p className="max-w-md text-muted">{recognition.body}</p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recognition.slots.map((slot, index) => {
            const Icon = marks[index];
            return (
              <li key={slot.name} className="flex min-h-full flex-col rounded-3xl border border-border bg-surface-1 p-6">
                <Icon aria-hidden size={22} strokeWidth={1.75} className="text-accent" />
                <h3 className="mt-6 font-display text-2xl tracking-[-0.04em]">{slot.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{slot.detail}</p>
                <p className="mt-6 text-xs uppercase tracking-[0.16em] text-muted">{slot.status}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
