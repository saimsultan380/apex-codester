"use client";

import { services } from "@/content/services";
import { cx } from "@/lib/cx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export function ServicesMenu({ active }: { active: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState(0);
  const current = services[group];
  const onServices = pathname.startsWith("/services");

  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <Link
        href="/services/"
        aria-current={onServices ? "page" : undefined}
        aria-expanded={open}
        className={cx("text-sm tracking-wide", active || onServices ? "text-accent" : "text-text/90 hover:text-text")}
        onFocus={() => setOpen(true)}
      >
        Services
      </Link>
      {open ? (
        <div className="absolute top-full left-1/2 z-50 w-[640px] -translate-x-1/2 pt-4">
          <div className="grid grid-cols-[1fr_1fr] overflow-hidden rounded-2xl border border-border bg-surface-1 shadow-[inset_0_1px_0_var(--highlight)]">
            <ul className="border-r border-border p-2">
              {services.map((service, index) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}/`}
                    className={cx(
                      "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm",
                      index === group ? "bg-surface-2 text-accent" : "text-text hover:bg-surface-2",
                    )}
                    onMouseEnter={() => setGroup(index)}
                    onFocus={() => setGroup(index)}
                  >
                    {service.label}
                    <span aria-hidden>›</span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="p-2">
              {current.items.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}/`}
                    className="block rounded-xl px-3 py-2.5 text-sm text-text hover:bg-surface-2 hover:text-accent"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}
