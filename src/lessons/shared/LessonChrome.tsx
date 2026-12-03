"use client";

import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { PulseRing } from "@/components/Motion";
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
    <div className="sz-surface flex flex-wrap items-center justify-between gap-4 rounded-[1.25rem] px-5 py-4">
      <div>
        <p className="sz-eyebrow text-muted">
          {isMcq ? `Skill score · Level ${level}` : "Written practice"}
        </p>
        {isMcq ? (
          <>
            <p className="mt-1 font-display text-3xl font-semibold leading-none text-ink">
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
        <Link href={practiceHref} className="sz-btn sz-btn-primary px-5 py-3">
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
        className="sz-btn sz-btn-gold relative w-full rounded-[1.25rem] px-6 py-4 text-[15px]"
      >
        <PulseRing className="rounded-[1.25rem] border-2 border-accent" scale={1.05} />
        {label.replace(/\s*→\s*$/, "")}
        <ArrowRightIcon size={18} />
      </Link>
    </div>
  );
}

