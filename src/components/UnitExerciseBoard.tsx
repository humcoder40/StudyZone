"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRightIcon,
  BookIcon,
  PencilIcon,
  StarIcon,
  TargetIcon,
} from "@/components/Icons";
import { PulseRing } from "@/components/Motion";
import {
  EXERCISE_GROUPS,
  type ExerciseDef,
  type ExerciseGroup,
} from "@/lib/bookExercises";
import { SMART_SCORE_TARGET } from "@/lib/smartScore";

type Row = {
  def: ExerciseDef;
  count: number;
  score: number;
  label: string;
};

const GROUP_BLURB: Record<ExerciseGroup, string> = {
  Reading: "Understand the chapter text",
  Vocabulary: "Words, meanings, and idioms",
  Language: "Grammar and language tools",
  Writing: "Edit, proofread, and write",
};

function GroupIcon({ group }: { group: ExerciseGroup }) {
  if (group === "Reading") return <BookIcon size={16} />;
  if (group === "Writing") return <PencilIcon size={16} />;
  if (group === "Language") return <TargetIcon size={16} />;
  return <StarIcon size={16} />;
}

function SkillRing({ score, done }: { score: number; done: boolean }) {
  const size = 44;
  const stroke = 4;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.min(100, Math.max(0, score)) / 100;
  return (
    <div className="relative h-11 w-11 shrink-0" aria-hidden>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0 -rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          className="stroke-ink/10"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          className={done ? "stroke-accent-deep" : "stroke-brand"}
        />
      </svg>
      <div
        className={`absolute inset-[5px] flex items-center justify-center rounded-full text-[11px] font-extrabold ${
          done ? "bg-accent text-ink" : "bg-brand-soft text-brand"
        }`}
      >
        {done ? <StarIcon size={15} fill="currentColor" strokeWidth={1.5} /> : score}
      </div>
    </div>
  );
}

export function UnitExerciseBoard({
  unitNumber,
  rows,
}: {
  unitNumber: number;
  rows: Row[];
}) {
  const reduce = useReducedMotion();

  const byGroup = EXERCISE_GROUPS.map((group) => ({
    group,
    items: rows.filter((r) => r.def.group === group),
  })).filter((g) => g.items.length > 0);

  const continueRow =
    rows.find((r) => r.score > 0 && r.score < SMART_SCORE_TARGET) ??
    rows.find((r) => r.score < SMART_SCORE_TARGET) ??
    null;

  const doneCount = rows.filter((r) => r.score >= SMART_SCORE_TARGET).length;

  if (byGroup.length === 0) {
    return (
      <p className="sz-surface rounded-[1.5rem] p-5 text-sm text-muted">
        No book exercises loaded for this unit yet.
      </p>
    );
  }

  // Stagger cards in book order, across groups.
  const order = new Map(rows.map((r, i) => [r.def.key, i]));

  return (
    <section className="sz-surface scroll-mt-20 rounded-[1.5rem] p-4 sm:p-5" id="exercises">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="sz-eyebrow text-brand">Book exercises</p>
          <h2 className="mt-0.5 font-display text-xl font-semibold text-ink sm:text-2xl">
            Learn, then practise
          </h2>
        </div>
        <p className="rounded-full bg-brand-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-brand">
          {doneCount}/{rows.length} at {SMART_SCORE_TARGET}+
        </p>
      </div>

      {/* Segmented unit progress: one pip per exercise */}
      <div className="mt-3 flex gap-1" aria-hidden>
        {rows.map((r, i) => (
          <motion.span
            key={r.def.key}
            className={`h-2 flex-1 origin-left rounded-full ${
              r.score >= SMART_SCORE_TARGET
                ? "bg-accent"
                : r.score > 0
                  ? "bg-brand"
                  : "bg-bg-deep"
            }`}
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.35, delay: 0.15 + i * 0.05, ease: "easeOut" }}
          />
        ))}
      </div>

      {continueRow ? (
        <Link
          href={`/path/${unitNumber}/${continueRow.def.key}`}
          className="sz-forest group mt-4 flex items-center gap-3.5 rounded-2xl border border-brand-ink/30 p-3.5 shadow-[var(--shadow-pop)]"
        >
          <span className="relative block shrink-0">
            <PulseRing />
            <SkillRing
              score={continueRow.score}
              done={continueRow.score >= SMART_SCORE_TARGET}
            />
          </span>
          <span className="min-w-0 flex-1">
            <span className="sz-eyebrow block text-accent">
              {continueRow.score > 0 ? "Continue" : "Start here"}
            </span>
            <span className="mt-0.5 block truncate text-[15px] font-bold">
              {continueRow.def.title}
            </span>
            <span className="block truncate text-xs text-white/75">
              {continueRow.def.bookLabel} · Learn, then practise
            </span>
          </span>
          <span className="flex h-9 shrink-0 items-center gap-1.5 rounded-xl bg-accent px-3 text-xs font-extrabold text-ink shadow-[0_3px_0_var(--accent-deep)] transition-transform group-hover:-translate-y-0.5 group-active:translate-y-0.5">
            Open
            <ArrowRightIcon size={14} />
          </span>
        </Link>
      ) : (
        <div className="glass-night mt-4 flex items-center gap-3 rounded-2xl p-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-ink">
            <StarIcon size={18} fill="currentColor" strokeWidth={1.5} />
          </span>
          <p className="text-sm font-semibold">
            Unit cleared — every exercise hit Skill score {SMART_SCORE_TARGET}.
          </p>
        </div>
      )}

      <div className="mt-5 grid grid-cols-1 gap-5">
        {byGroup.map(({ group, items }) => (
          <div key={group}>
            <div className="mb-2 flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand text-white">
                <GroupIcon group={group} />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-lg font-semibold leading-none text-ink">
                  {group}
                </h3>
                <p className="mt-0.5 text-[11px] text-muted">
                  {GROUP_BLURB[group]}
                </p>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wide text-muted">
                {items.length} exercise{items.length === 1 ? "" : "s"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-1">
              {items.map(({ def, count, score, label }) => {
                const done = score >= SMART_SCORE_TARGET;
                const isContinue = continueRow?.def.key === def.key;
                const delay = 0.04 * (order.get(def.key) ?? 0);
                return (
                  <motion.div
                    key={def.key}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: reduce ? 0 : delay }}
                    whileHover={reduce ? undefined : { y: -3 }}
                    whileTap={reduce ? undefined : { scale: 0.98 }}
                  >
                    <Link
                      href={`/path/${unitNumber}/${def.key}`}
                      className={`group block h-full overflow-hidden rounded-2xl border bg-paper shadow-[0_3px_0_rgba(21,36,28,0.08)] transition-colors hover:border-brand/45 ${
                        isContinue
                          ? "border-brand/50"
                          : done
                            ? "border-accent/60"
                            : "border-line"
                      }`}
                    >
                      <div className="flex items-center gap-3 px-3 py-3">
                        <SkillRing score={score} done={done} />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[10px] font-extrabold uppercase tracking-wide text-brand">
                            {def.bookLabel}
                            {isContinue ? " · next" : ""}
                          </p>
                          <p className="mt-0.5 text-sm font-bold leading-snug text-ink">
                            {def.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-muted">
                            {count} item{count === 1 ? "" : "s"}
                          </p>
                        </div>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                          <ArrowRightIcon size={15} />
                        </span>
                      </div>
                      <div
                        className={`flex items-center justify-between gap-2 border-t px-3 py-1.5 text-[11px] font-semibold ${
                          done
                            ? "border-accent/40 bg-accent-soft/70 text-ink"
                            : "border-line bg-paper-2 text-ink/80"
                        }`}
                      >
                        <span className="truncate">{label}</span>
                        <span className="font-extrabold">{score}%</span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
