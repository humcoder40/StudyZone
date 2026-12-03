"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRightIcon, StarIcon } from "@/components/Icons";
import { PulseRing, Reveal, SPRING_POP } from "@/components/Motion";
import { SMART_SCORE_TARGET } from "@/lib/smartScore";

export type PathUnit = {
  id: string;
  number: number;
  title: string;
  cleared: boolean;
  stars: number;
  /** 0–100 average / best available progress for display */
  progress: number;
};

export type NodeState = "cleared" | "current" | "started" | "next" | "locked";

export function nodeState(
  unit: PathUnit,
  index: number,
  units: PathUnit[],
  continueId: string | null,
): NodeState {
  if (unit.cleared) return "cleared";
  if (continueId && unit.id === continueId) return "current";
  if (unit.progress > 0) return "started";
  const prev = index > 0 ? units[index - 1] : null;
  if (!prev || prev.cleared || prev.progress > 0) return "next";
  return "locked";
}

export function pickContinueUnit(units: PathUnit[]): PathUnit | null {
  return (
    units.find((u) => !u.cleared && u.progress > 0) ??
    units.find((u) => !u.cleared) ??
    null
  );
}

export function ProgressRing({
  progress,
  size,
  stroke = 5,
  trackClass,
  fillClass,
}: {
  progress: number;
  size: number;
  stroke?: number;
  trackClass: string;
  fillClass: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.min(100, Math.max(0, progress)) / 100;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="absolute inset-0 -rotate-90"
      aria-hidden
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        strokeWidth={stroke}
        className={trackClass}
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
        className={fillClass}
      />
    </svg>
  );
}

export function UnitPath({
  units,
  bookTitle,
}: {
  units: PathUnit[];
  bookTitle: string;
}) {
  const reduce = useReducedMotion();
  const continueUnit = pickContinueUnit(units);
  const clearedCount = units.filter((u) => u.cleared).length;
  const starCount = units.reduce((n, u) => n + (u.cleared ? u.stars : 0), 0);
  const overall =
    units.length > 0
      ? Math.round(
          units.reduce((s, u) => s + (u.cleared ? 100 : u.progress), 0) /
            units.length,
        )
      : 0;

  const states = units.map((u, i) =>
    nodeState(u, i, units, continueUnit?.id ?? null),
  );

  return (
    <div className="space-y-3">
      <Reveal>
        <div className="sz-surface flex flex-wrap items-center gap-3 rounded-[1.25rem] px-4 py-3 sm:gap-4 sm:px-5">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-display text-lg font-semibold text-ink sm:text-xl">
                Unit timeline
              </p>
              <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-brand">
                {clearedCount}/{units.length} cleared
              </span>
              <span className="text-xs text-muted">{bookTitle}</span>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <div className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-bg-deep">
                <motion.div
                  className="h-full origin-left rounded-full bg-gradient-to-r from-brand via-[#2aa37a] to-accent"
                  initial={reduce ? false : { scaleX: 0 }}
                  animate={{ scaleX: Math.max(0.02, overall / 100) }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />
              </div>
              <p className="shrink-0 text-xs font-extrabold text-brand">
                {overall}%
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-muted">
            <span className="rounded-xl bg-paper-2 px-2.5 py-1.5 text-ink">
              {starCount}★
            </span>
            <span className="rounded-xl bg-paper-2 px-2.5 py-1.5">
              Goal {SMART_SCORE_TARGET}
            </span>
            {continueUnit ? (
              <Link
                href={`/path/${continueUnit.number}`}
                className="sz-btn sz-btn-gold !px-3 !py-2 text-xs shadow-[0_3px_0_var(--accent-deep)]"
              >
                Jump to Unit {continueUnit.number}
                <ArrowRightIcon size={14} />
              </Link>
            ) : null}
          </div>
        </div>
      </Reveal>

      <div className="sz-surface rounded-[1.5rem] p-3 sm:p-4">
        <ol className="relative space-y-0">
          {/* straight spine */}
          <div
            className="pointer-events-none absolute bottom-6 top-6 left-[1.85rem] w-1 rounded-full bg-gradient-to-b from-brand via-brand/40 to-line sm:left-[2.1rem]"
            aria-hidden
          />

          {units.map((u, i) => {
            const state = states[i]!;
            const isCurrent = state === "current";
            const pct = u.cleared ? 100 : u.progress;

            return (
              <motion.li
                key={u.id}
                initial={reduce ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  ...SPRING_POP,
                  delay: reduce ? 0 : Math.min(i * 0.05, 0.45),
                }}
                className="relative"
              >
                <Link
                  href={`/path/${u.number}`}
                  className={`group relative mb-2.5 flex gap-3 rounded-[1.35rem] border-2 bg-paper p-3 pr-3.5 transition-[transform,border-color,box-shadow] duration-200 sm:gap-4 sm:p-3.5 ${
                    isCurrent
                      ? "border-brand/55 shadow-[0_8px_28px_rgba(15,107,76,0.14)] ring-2 ring-brand/15"
                      : state === "cleared"
                        ? "border-accent/45 hover:border-accent/70"
                        : "border-line hover:border-brand/35"
                  } ${state === "locked" ? "opacity-85" : ""} hover:-translate-y-0.5`}
                >
                  {/* node */}
                  <div className="relative z-10 shrink-0">
                    <div
                      className={`relative flex h-14 w-14 items-center justify-center sm:h-[3.75rem] sm:w-[3.75rem]`}
                    >
                      {isCurrent && !reduce ? (
                        <PulseRing className="rounded-full border-[3px] border-brand/40" />
                      ) : null}
                      <ProgressRing
                        progress={pct}
                        size={60}
                        stroke={isCurrent ? 5 : 4}
                        trackClass={
                          state === "cleared"
                            ? "stroke-accent/30"
                            : "stroke-ink/10"
                        }
                        fillClass={
                          state === "cleared"
                            ? "stroke-accent-deep"
                            : "stroke-brand"
                        }
                      />
                      <motion.span
                        className={`absolute inset-[7px] flex items-center justify-center rounded-full text-base font-extrabold sm:text-lg ${
                          state === "cleared"
                            ? "bg-accent text-ink shadow-[0_3px_0_var(--accent-deep)]"
                            : isCurrent
                              ? "bg-brand text-white shadow-[0_3px_0_var(--brand-ink)]"
                              : state === "started"
                                ? "bg-brand-soft text-brand"
                                : "bg-bg-deep text-muted"
                        }`}
                        animate={
                          isCurrent && !reduce
                            ? { scale: [1, 1.05, 1] }
                            : undefined
                        }
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        {state === "cleared" ? (
                          <StarIcon
                            size={20}
                            fill="currentColor"
                            strokeWidth={1.5}
                          />
                        ) : (
                          u.number
                        )}
                      </motion.span>
                    </div>
                  </div>

                  {/* body — fills width */}
                  <div className="min-w-0 flex-1 py-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {isCurrent ? (
                        <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white">
                          {u.progress > 0 ? "Continue" : "Start here"}
                        </span>
                      ) : state === "cleared" ? (
                        <span className="text-[10px] font-extrabold uppercase tracking-wide text-accent-deep">
                          Cleared · {u.stars}★
                        </span>
                      ) : (
                        <span className="text-[10px] font-extrabold uppercase tracking-wide text-muted">
                          Unit {u.number}
                        </span>
                      )}
                      {isCurrent ? (
                        <motion.span
                          className="rounded-md bg-[#ff4b4b] px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-white shadow-[0_2px_0_#c53030]"
                          animate={reduce ? undefined : { y: [0, -2, 0] }}
                          transition={{
                            duration: 1.4,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        >
                          Go
                        </motion.span>
                      ) : null}
                    </div>

                    <p className="mt-1 font-display text-base font-semibold leading-snug text-ink sm:text-lg">
                      {u.title}
                    </p>

                    <div className="mt-2.5 flex items-center gap-3">
                      <div className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-bg-deep">
                        <motion.div
                          className={`h-full origin-left rounded-full ${
                            state === "cleared"
                              ? "bg-accent"
                              : "bg-gradient-to-r from-brand to-[#2aa37a]"
                          }`}
                          initial={reduce ? false : { scaleX: 0 }}
                          whileInView={{ scaleX: Math.max(0.02, pct / 100) }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{
                            duration: 0.55,
                            ease: "easeOut",
                            delay: reduce ? 0 : 0.05 * i,
                          }}
                        />
                      </div>
                      <span className="shrink-0 text-[11px] font-extrabold text-muted">
                        {pct}%
                      </span>
                    </div>
                  </div>

                  <span
                    className={`hidden shrink-0 self-center rounded-xl px-3 py-2 text-xs font-extrabold transition-transform group-hover:translate-x-0.5 sm:inline-flex sm:items-center sm:gap-1 ${
                      isCurrent
                        ? "bg-accent text-ink"
                        : "bg-brand-soft text-brand"
                    }`}
                  >
                    Open
                    <ArrowRightIcon size={14} />
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
