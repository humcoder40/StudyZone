"use client";

import Link from "next/link";
import { SMART_SCORE_TARGET } from "@/lib/smartScore";

export function ScorePracticeBar({
  level,
  smartScore,
  statusText,
  loggedIn,
  hasPractice,
  practiceHref,
  practiceLabel = "Start practice →",
  isMcq = true,
}: {
  level: number;
  smartScore: number;
  statusText: string | null;
  loggedIn: boolean;
  hasPractice: boolean;
  practiceHref: string;
  practiceLabel?: string;
  isMcq?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-[1.25rem] border border-line bg-card px-5 py-4 shadow-[var(--shadow)]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          {isMcq ? `SmartScore · Level ${level}` : "Written practice"}
        </p>
        {isMcq ? (
          <>
            <p className="mt-1 text-2xl font-bold text-ink">
              {smartScore}
              <span className="text-base font-medium text-muted">
                {" "}
                / {SMART_SCORE_TARGET}
              </span>
            </p>
            {statusText ? (
              <p className="text-sm text-muted">{statusText}</p>
            ) : null}
          </>
        ) : (
          <p className="mt-1 text-sm text-ink/90">
            Write your answer, then compare with the model key.
          </p>
        )}
        {!loggedIn ? (
          <p className="mt-1 text-xs font-medium text-ink">
            Log in to save progress.
          </p>
        ) : null}
      </div>
      {hasPractice ? (
        <Link
          href={practiceHref}
          className="rounded-2xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-[var(--shadow)]"
        >
          {practiceLabel}
        </Link>
      ) : null}
    </div>
  );
}

/** Inline CTA at the end of Learn — scrolls with the page, not sticky. */
export function BottomPracticeCta({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <div className="pt-2">
      <Link
        href={href}
        className="flex w-full items-center justify-center rounded-[1.25rem] bg-brand px-6 py-4 text-sm font-semibold text-white shadow-[var(--shadow)]"
      >
        {label}
      </Link>
    </div>
  );
}

