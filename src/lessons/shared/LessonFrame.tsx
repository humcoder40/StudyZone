"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import {
  BottomPracticeCta,
  ScorePracticeBar,
} from "@/lessons/shared/LessonChrome";
import type { SkillLessonProps } from "@/lessons/types";

export function LessonFrame({
  props,
  eyebrow,
  title,
  blurb,
  gradient,
  isMcq = true,
  practiceLabel,
  children,
}: {
  props: SkillLessonProps;
  eyebrow: string;
  title: string;
  blurb: string;
  gradient: string;
  isMcq?: boolean;
  practiceLabel?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const {
    practiceHref,
    smartScore,
    level,
    statusText,
    loggedIn,
    hasPractice,
    chapterHint,
    unitFocus,
  } = props;

  return (
    <div className="space-y-8">
      <motion.section
        initial={false}
        animate={reduce ? undefined : { y: [10, 0] }}
        transition={{ duration: 0.35 }}
        className="overflow-hidden rounded-[1.75rem] border border-line shadow-[var(--shadow)]"
      >
        <div className="relative px-6 py-8 sm:px-8 sm:py-10" style={{ background: gradient }}>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
            {eyebrow}
          </p>
          <h2
            className="mt-2 max-w-xl text-3xl leading-tight text-white sm:text-4xl"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            {title}
          </h2>
          <p className="mt-3 max-w-md text-sm leading-snug text-white/85">
            {blurb}
          </p>
          {unitFocus ? (
            <p className="mt-4 inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white/90">
              {unitFocus}
            </p>
          ) : null}
        </div>
      </motion.section>

      <ScorePracticeBar
        level={level}
        smartScore={smartScore}
        statusText={statusText}
        loggedIn={loggedIn}
        hasPractice={hasPractice}
        practiceHref={practiceHref}
        isMcq={isMcq}
        practiceLabel={practiceLabel}
      />

      {chapterHint ? (
        <div className="rounded-[1.25rem] border border-accent/35 bg-accent-soft/70 px-4 py-3.5 sm:px-5">
          <p className="text-[11px] font-bold uppercase tracking-wide text-ink/70">
            This chapter
          </p>
          <p className="mt-1 text-sm leading-relaxed text-ink">{chapterHint}</p>
        </div>
      ) : null}

      {children}

      {hasPractice ? (
        <BottomPracticeCta
          href={practiceHref}
          label={practiceLabel ?? "I’m ready — start practice →"}
        />
      ) : null}
    </div>
  );
}

export function MotionCard({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      initial={false}
      whileInView={reduce ? undefined : { y: [8, 0] }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: reduce ? 0 : delay }}
      className={`rounded-[1.5rem] border border-line bg-card p-5 shadow-[var(--shadow)] sm:p-6 ${className}`}
    >
      {children}
    </motion.section>
  );
}
