"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BoltIcon,
  BookIcon,
  ChevronLeftIcon,
  FlameIcon,
  LogoMark,
  PencilIcon,
  TargetIcon,
} from "@/components/Icons";
import { SMART_SCORE_TARGET } from "@/lib/smartScore";

/** Slow bob for the decorative cards on the brand panel. */
function Float({
  children,
  className,
  delay = 0,
  rotate = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  rotate?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={{ rotate }}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      animate={
        reduce ? { opacity: 1 } : { opacity: 1, y: [0, -8, 0] }
      }
      transition={
        reduce
          ? { duration: 0 }
          : {
              opacity: { duration: 0.5, delay },
              y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay },
            }
      }
    >
      {children}
    </motion.div>
  );
}

const POINTS = [
  { icon: <BookIcon size={16} />, text: "Every chapter explained with scenes and diagrams" },
  { icon: <TargetIcon size={16} />, text: `Practise book MCQs to a Skill score of ${SMART_SCORE_TARGET}` },
  { icon: <PencilIcon size={16} />, text: "Short answers checked with AI feedback" },
];

/**
 * Full-bleed frame for /login and /signup: forest brand panel + form card.
 * These routes skip the main AppShell chrome.
 */
export function AuthShell({ children }: { children: ReactNode }) {
  const circumference = 2 * Math.PI * 34;

  return (
    <div className="grid min-h-dvh w-full lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
      {/* Brand panel (desktop) */}
      <aside className="sz-forest relative hidden overflow-hidden p-9 lg:flex lg:flex-col xl:p-12">
        <Link href="/" className="flex items-center gap-3" aria-label="StudyZone home">
          <LogoMark size={40} />
          <span className="leading-none">
            <span className="block font-display text-2xl font-semibold tracking-tight">
              StudyZone
            </span>
            <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">
              Class 10 · English
            </span>
          </span>
        </Link>

        {/* Decorative stack: what a session feels like */}
        <div className="relative mx-auto my-8 h-64 w-full max-w-sm flex-1" aria-hidden>
          <Float
            className="absolute left-0 top-4 w-56 rounded-3xl border-4 border-paper bg-paper p-4 text-ink shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
            rotate={-4}
          >
            <p className="sz-eyebrow text-brand">Skill score</p>
            <div className="mt-2 flex items-center gap-3">
              <span className="relative block h-[76px] w-[76px]">
                <svg viewBox="0 0 76 76" className="h-full w-full -rotate-90">
                  <circle cx="38" cy="38" r="34" fill="none" strokeWidth="7" className="stroke-ink/10" />
                  <circle
                    cx="38"
                    cy="38"
                    r="34"
                    fill="none"
                    strokeWidth="7"
                    strokeLinecap="round"
                    className="stroke-brand"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference * (1 - SMART_SCORE_TARGET / 100)}
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center font-display text-2xl font-semibold">
                  {SMART_SCORE_TARGET}
                </span>
              </span>
              <span className="text-xs font-semibold leading-snug text-muted">
                Hit the goal on every exercise to clear a unit.
              </span>
            </div>
          </Float>

          <Float
            className="glass-night absolute right-0 top-0 flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-extrabold"
            delay={0.6}
            rotate={5}
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-ink">
              <BoltIcon size={13} fill="currentColor" />
            </span>
            XP for every right answer
          </Float>

          <Float
            className="absolute bottom-2 right-4 flex items-center gap-2 rounded-2xl bg-accent px-4 py-3 text-sm font-extrabold text-ink shadow-[0_5px_0_var(--accent-deep)]"
            delay={1.1}
            rotate={3}
          >
            <FlameIcon size={18} fill="currentColor" />
            Keep your streak
          </Float>
        </div>

        <div>
          <h2 className="max-w-md font-display text-4xl font-semibold leading-[1.08] xl:text-5xl">
            Learn it. Practise it. Own it.
          </h2>
          <ul className="mt-5 grid gap-2.5">
            {POINTS.map((p) => (
              <li key={p.text} className="flex items-center gap-3 text-sm text-white/85">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/12 text-accent ring-1 ring-white/15">
                  {p.icon}
                </span>
                {p.text}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Form column */}
      <main className="flex min-w-0 flex-col px-4 py-5 sm:px-8">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 lg:invisible"
            aria-label="StudyZone home"
          >
            <LogoMark size={32} />
            <span className="font-display text-xl font-semibold text-brand">
              StudyZone
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex h-9 items-center gap-1 rounded-xl border border-line bg-paper pl-2 pr-3 text-xs font-bold text-ink hover:border-brand/40"
          >
            <ChevronLeftIcon size={15} />
            Back to dashboard
          </Link>
        </div>

        <motion.div
          className="m-auto w-full max-w-md py-6"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="sz-surface rounded-[1.75rem] p-5 sm:p-7">{children}</div>
          <p className="mt-4 text-center text-[11px] font-medium text-muted">
            Punjab Textbook Board · Class 10 English
          </p>
        </motion.div>
      </main>
    </div>
  );
}
