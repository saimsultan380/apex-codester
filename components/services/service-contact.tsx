import { ButtonLink } from "@/components/ui/button-link";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function ServiceContact({ title, description, action, related }: {
  title: string;
  description: string;
  action: string;
  related: { href: string; label: string };
}) {
  return (
    <section className="border-t border-border pt-8">
      <h2 className="font-display text-3xl tracking-tight md:text-4xl">{title}</h2>
      <p className="mt-3 max-w-xl leading-relaxed text-muted">{description}</p>
      <div className="mt-6 flex flex-wrap items-center gap-5">
        <ButtonLink href="/contact/" variant="contrast">{action}</ButtonLink>
        <Link href={related.href} className="inline-flex items-center gap-2 font-medium text-accent hover:underline">
          {related.label}<ArrowUpRight aria-hidden className="size-4" />
        </Link>
      </div>
    </section>
  );
}
