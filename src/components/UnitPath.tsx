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

export function UnitPath({
  units,
  bookTitle,
}: {
  units: PathUnit[];
  bookTitle: string;
}) {
  const reduce = useReducedMotion();

  return (
    <div>
      <p className="text-sm text-muted">{bookTitle} · unit path</p>

      <div className="relative mt-8 space-y-0">
        <div className="pointer-events-none absolute top-4 bottom-4 left-[1.65rem] w-0.5 bg-gradient-to-b from-brand via-brand/40 to-line sm:left-[1.9rem]" />

        {units.map((u, i) => {
          // Soft mute if previous unit has no progress yet (still clickable)
          const muted = i > 0 && units[i - 1]?.progress === 0 && !units[i - 1]?.cleared;

          return (
            <motion.div
              key={u.id}
              initial={reduce ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: reduce ? 0 : i * 0.04 }}
              className="relative flex gap-4 pb-6"
            >
              <div
                className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold shadow-[var(--shadow)] sm:h-14 sm:w-14 sm:text-base ${
                  u.cleared
                    ? "border-accent bg-accent text-ink"
                    : u.progress > 0
                      ? "border-brand bg-brand text-white"
                      : "border-line bg-white text-muted"
                } ${muted ? "opacity-70" : ""}`}
              >
                {u.cleared ? "★" : u.number}
              </div>

              <Link
                href={`/ixl/${u.number}`}
                className={`min-w-0 flex-1 rounded-3xl border border-line bg-card p-4 shadow-[var(--shadow)] backdrop-blur-md transition hover:-translate-y-0.5 ${
                  muted ? "opacity-80" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Unit {u.number}
                      {u.cleared ? " · cleared" : ""}
                    </p>
                    <p className="mt-1 text-base font-semibold leading-snug text-ink sm:text-lg">
                      {u.title}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-brand">
                    {u.cleared ? `${u.stars}★` : u.progress > 0 ? `${u.progress}%` : "Start"}
                  </p>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-bg-deep">
                  <div
                    className="h-full rounded-full bg-brand"
                    style={{ width: `${Math.min(100, u.progress)}%` }}
                  />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
