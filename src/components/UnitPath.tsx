"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

export type PathUnit = {
  id: string;
  number: number;
  title: string;
  cleared: boolean;
  stars: number;
  /** 0–100 average / best available progress for display */
  progress: number;
};

type NodeState = "cleared" | "current" | "started" | "next" | "locked";

function nodeState(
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

function ProgressRing({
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
  const continueUnit =
    units.find((u) => !u.cleared && u.progress > 0) ??
    units.find((u) => !u.cleared) ??
    null;
  const clearedCount = units.filter((u) => u.cleared).length;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-muted">{bookTitle}</p>
          <p
            className="mt-1 text-xl font-semibold text-ink sm:text-2xl"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            Climb the path
          </p>
        </div>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          {clearedCount} / {units.length} cleared
        </p>
      </div>

      {continueUnit ? (
        <Link
          href={`/path/${continueUnit.number}`}
          className="group relative mt-6 block overflow-hidden rounded-[1.75rem] border border-brand/30 bg-gradient-to-br from-brand to-[#0a4d38] p-5 text-white shadow-[var(--shadow)] transition hover:brightness-[1.03] sm:p-6"
        >
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="relative h-[4.5rem] w-[4.5rem] shrink-0">
              <ProgressRing
                progress={continueUnit.cleared ? 100 : continueUnit.progress}
                size={72}
                stroke={6}
                trackClass="stroke-white/25"
                fillClass="stroke-accent"
              />
              <div className="absolute inset-2 flex items-center justify-center rounded-full bg-white/15 text-xl font-bold">
                {continueUnit.cleared ? "★" : continueUnit.number}
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                {continueUnit.progress > 0 ? "Continue" : "Start here"}
              </p>
              <p className="mt-1 truncate text-lg font-semibold sm:text-xl">
                Unit {continueUnit.number} · {continueUnit.title}
              </p>
              <p className="mt-1 text-sm text-white/75">
                {continueUnit.progress > 0
                  ? `${continueUnit.progress}% along this unit — pick up where you left off`
                  : "Learn the key ideas, then practise to SmartScore 80"}
              </p>
            </div>
            <span className="hidden shrink-0 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-brand transition group-hover:translate-x-0.5 sm:inline-flex">
              Open →
            </span>
          </div>
        </Link>
      ) : (
        <div className="mt-6 rounded-[1.5rem] border border-accent/40 bg-accent/20 px-5 py-4 text-sm font-semibold text-ink">
          Path complete — every unit cleared. Review any unit below.
        </div>
      )}

      <div className="relative mt-10 pb-4">
        {/* soft trail behind nodes */}
        <div
          className="pointer-events-none absolute inset-x-0 top-8 bottom-8 mx-auto w-[3px] rounded-full bg-gradient-to-b from-brand/50 via-line to-line"
          aria-hidden
        />

        <ol className="relative space-y-2">
          {units.map((u, i) => {
            const state = nodeState(u, i, units, continueUnit?.id ?? null);
            const side = i % 2 === 0 ? "left" : "right";
            const isCurrent = state === "current";
            const ringSize = isCurrent ? 88 : 72;

            return (
              <motion.li
                key={u.id}
                initial={false}
                animate={
                  reduce
                    ? undefined
                    : { opacity: [0.85, 1], y: [10, 0] }
                }
                transition={{ delay: reduce ? 0 : i * 0.04, duration: 0.35 }}
                className={`relative flex items-center ${
                  side === "left" ? "justify-start pr-6" : "justify-end pl-6"
                }`}
              >
                <Link
                  href={`/path/${u.number}`}
                  className={`group relative flex max-w-[min(100%,22rem)] items-center gap-3 rounded-[1.5rem] border bg-card/95 p-3 shadow-[var(--shadow)] backdrop-blur-sm transition hover:-translate-y-0.5 sm:gap-4 sm:p-3.5 ${
                    side === "right" ? "flex-row-reverse text-right" : ""
                  } ${
                    isCurrent
                      ? "border-brand/40 ring-2 ring-brand/20"
                      : state === "cleared"
                        ? "border-accent/50"
                        : state === "locked"
                          ? "border-line opacity-70"
                          : "border-line"
                  }`}
                >
                  <div
                    className="relative shrink-0"
                    style={{ width: ringSize, height: ringSize }}
                  >
                    {isCurrent && !reduce ? (
                      <motion.span
                        className="absolute inset-0 rounded-full border-2 border-brand/35"
                        animate={{ scale: [1, 1.14, 1], opacity: [0.55, 0, 0.55] }}
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                        aria-hidden
                      />
                    ) : null}
                    <ProgressRing
                      progress={u.cleared ? 100 : u.progress}
                      size={ringSize}
                      stroke={isCurrent ? 6 : 5}
                      trackClass={
                        state === "cleared"
                          ? "stroke-accent/35"
                          : "stroke-line"
                      }
                      fillClass={
                        state === "cleared"
                          ? "stroke-accent"
                          : isCurrent || state === "started"
                            ? "stroke-brand"
                            : "stroke-muted"
                      }
                    />
                    <div
                      className={`absolute inset-[8px] flex items-center justify-center rounded-full text-base font-bold sm:text-lg ${
                        state === "cleared"
                          ? "bg-accent text-ink"
                          : isCurrent
                            ? "bg-brand text-white"
                            : state === "started"
                              ? "bg-brand-soft text-brand"
                              : "bg-bg-deep text-muted"
                      }`}
                    >
                      {state === "cleared" ? "★" : u.number}
                    </div>
                  </div>

                  <div className="min-w-0 flex-1 py-0.5">
                    {isCurrent ? (
                      <span className="mb-1 inline-block rounded-full bg-brand px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                        {u.progress > 0 ? "Continue" : "Start"}
                      </span>
                    ) : state === "cleared" ? (
                      <span className="mb-1 inline-block text-[10px] font-bold uppercase tracking-wide text-accent">
                        Cleared · {u.stars}★
                      </span>
                    ) : (
                      <span className="mb-1 inline-block text-[10px] font-bold uppercase tracking-wide text-muted">
                        Unit {u.number}
                      </span>
                    )}
                    <p className="text-sm font-semibold leading-snug text-ink sm:text-base">
                      {u.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      {state === "cleared"
                        ? "Review anytime"
                        : u.progress > 0
                          ? `${u.progress}% path progress`
                          : state === "locked"
                            ? "Open when ready"
                            : "Not started"}
                    </p>
                  </div>
                </Link>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
