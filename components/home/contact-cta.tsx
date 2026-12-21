"use client";

import {
  budgetOptions,
  contactInterests,
  contactSection,
  timelineOptions,
} from "@/content/home";
import { contactSchema, type ContactInput } from "@/lib/contact";
import { cx } from "@/lib/cx";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";

export function ContactCta() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<(typeof contactInterests)[number][]>([]);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      interests: [],
      budget: "Not sure yet",
      timeline: "No fixed date",
      smsConsent: false,
      companyWebsite: "",
    },
  });
  const onSubmit = handleSubmit(async (values) => {
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      const body = (await response.json()) as { error?: string };
      if (!response.ok) {
        setStatus("error");
        setError(body.error ?? contactSection.configuredError);
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
      setError(contactSection.configuredError);
    }
  });

  const toggle = (interest: (typeof contactInterests)[number]) => {
    const next = selected.includes(interest)
      ? selected.filter((item) => item !== interest)
      : [...selected, interest];
    setSelected(next);
    setValue("interests", next, { shouldValidate: true });
  };

  return (
    <section id={contactSection.id} className="relative overflow-hidden px-5 py-28 md:px-10">
      <div className="glow pointer-events-none" aria-hidden />
      <div className="relative mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="font-display text-[clamp(2.8rem,5.6vw,5.2rem)] leading-[0.95] tracking-[-0.045em] text-text">
            Let&apos;s build something{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              people remember.
            </span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-muted">{contactSection.body}</p>
          <div className="mt-10 rounded-3xl border border-border bg-surface-1 p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">{contactSection.calLabel}</p>
            <p className="mt-4 font-display text-2xl tracking-[0.08em] text-accent">{contactSection.calLink}</p>
            <p className="mt-3 text-sm text-muted">{contactSection.calNote}</p>
          </div>
        </div>
        {status === "sent" ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border border-border bg-surface-1 p-8"
            role="status"
          >
            <p className="font-display text-4xl tracking-[-0.04em]">{contactSection.successTitle}</p>
            <p className="mt-4 text-muted">{contactSection.successBody}</p>
          </motion.div>
        ) : (
          <form onSubmit={onSubmit} className="rounded-3xl border border-border bg-surface-1 p-6 md:p-8" noValidate>
            <fieldset>
              <legend className="text-sm text-muted">{contactSection.interestsLabel}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {contactInterests.map((interest) => {
                  const on = selected.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(interest)}
                      className={cx(
                        "h-10 rounded-full border px-4 text-sm",
                        on ? "border-accent bg-accent text-white" : "border-border text-text",
                      )}
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
              {errors.interests ? <p className="mt-2 text-sm text-accent">{errors.interests.message}</p> : null}
            </fieldset>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Name" error={errors.name?.message}>
                <input className="field" autoComplete="name" {...register("name")} />
              </Field>
              <Field label="Email" error={errors.email?.message}>
                <input className="field" type="email" autoComplete="email" {...register("email")} />
              </Field>
              <Field label="Budget" error={errors.budget?.message}>
                <select className="field" {...register("budget")}>
                  {budgetOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </Field>
              <Field label="Timeline" error={errors.timeline?.message}>
                <select className="field" {...register("timeline")}>
                  {timelineOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </Field>
            </div>
            <Field label="Message" error={errors.message?.message} className="mt-4">
              <textarea className="field min-h-36" {...register("message")} />
            </Field>
            <label className="mt-4 flex items-start gap-3 text-sm text-muted">
              <input type="checkbox" className="mt-1" {...register("smsConsent")} />
              {contactSection.sms}
            </label>
            <label className="absolute -left-[9999px]" aria-hidden="true">
              {contactSection.honeypot}
              <input tabIndex={-1} autoComplete="off" {...register("companyWebsite")} />
            </label>
            {status === "error" ? <p className="mt-4 text-sm text-accent">{error}</p> : null}
            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 h-12 rounded-full bg-accent px-6 text-sm font-medium text-white disabled:opacity-60"
            >
              {status === "sending" ? contactSection.sending : contactSection.submit}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cx("block text-sm", className)}>
      <span className="text-muted">{label}</span>
      <span className="mt-2 block">{children}</span>
      {error ? <span className="mt-1 block text-accent">{error}</span> : null}
    </label>
  );
}
