"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/** Teach block: short title + readable prose + visual stage. */
export function TeachSection({
  title,
  lead,
  children,
  delay = 0,
}: {
  title: string;
  /** 2–4 sentences of teaching text — keep it human, not a wall. */
  lead?: string;
  children?: ReactNode;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      // Never start invisible — whileInView opacity:0 left Learn pages blank.
      initial={false}
      whileInView={reduce ? undefined : { y: [8, 0] }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: reduce ? 0 : delay }}
      className="overflow-hidden rounded-[1.75rem] border border-line bg-card shadow-[var(--shadow)]"
    >
      <div className="border-b border-line px-5 py-5 sm:px-7 sm:py-6">
        <h3
          className="text-xl font-semibold text-ink sm:text-2xl"
          style={{ fontFamily: "var(--font-fraunces), serif" }}
        >
          {title}
        </h3>
        {lead ? (
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink/85 sm:text-base">
            {lead}
          </p>
        ) : null}
      </div>
      {children ? (
        <div className="space-y-4 bg-gradient-to-b from-bg-deep/20 to-white p-4 sm:p-6">
          {children}
        </div>
      ) : null}
    </motion.section>
  );
}

export function ExampleCallout({
  label,
  children,
  tone = "brand",
}: {
  label: string;
  children: ReactNode;
  tone?: "brand" | "ok" | "accent" | "warn";
}) {
  const tones = {
    brand: "border-brand/25 bg-brand-soft/40",
    ok: "border-ok/25 bg-ok-soft/50",
    accent: "border-accent/30 bg-accent-soft/50",
    warn: "border-orange-300/50 bg-orange-50",
  };
  return (
    <div className={`rounded-2xl border px-4 py-3 ${tones[tone]}`}>
      <p className="text-[11px] font-bold uppercase tracking-wide text-muted">{label}</p>
      <div className="mt-1.5 text-sm leading-relaxed text-ink">{children}</div>
    </div>
  );
}

export function VisualChipGrid({
  items,
}: {
  items: { title: string; sub?: string; body?: string; color?: string; icon?: ReactNode }[];
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.title} className="rounded-2xl border border-line bg-white px-4 py-4">
          <div className="flex items-start gap-3">
            {item.icon ? (
              <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-xl bg-bg-deep/40">
                {item.icon}
              </div>
            ) : (
              <span
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                style={{ background: item.color ?? "#0f6b4c" }}
              />
            )}
            <div className="min-w-0 flex-1">
              <p className="font-bold text-ink">{item.title}</p>
              {item.sub ? (
                <p className="mt-0.5 text-xs font-semibold text-brand">{item.sub}</p>
              ) : null}
              {item.body ? (
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.body}</p>
              ) : null}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function RuleGrid({
  items,
}: {
  items: { title: string; body: string; color?: string; visual?: ReactNode }[];
}) {
  return (
    <VisualChipGrid
      items={items.map((i) => ({
        title: i.title,
        body: i.body,
        color: i.color,
        icon: i.visual,
      }))}
    />
  );
}
