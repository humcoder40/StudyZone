"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import {
  BadgeShelf,
  CountUp,
  type DashboardBadge,
} from "@/components/DashboardBits";
import {
  ArrowRightIcon,
  BoltIcon,
  FlameIcon,
  PathIcon,
  TargetIcon,
  TrophyIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Motion";
import { ProgressRing } from "@/components/UnitPath";
import type { PlayerHud } from "@/lib/player";
import {
  XP_CORRECT,
  XP_SKILL_TARGET,
  XP_UNIT_CLEAR,
} from "@/lib/player";
import type { ProgressHubData, ProgressSkillRow } from "@/lib/progressOverview";
import { SMART_SCORE_TARGET } from "@/lib/smartScore";

export function ProgressHub({
  data,
  hud,
  signedIn,
  firstName,
  badges,
}: {
  data: ProgressHubData | null;
  hud: PlayerHud | null;
  signedIn: boolean;
  firstName: string | null;
  badges: DashboardBadge[];
}) {
  const earned = new Set((hud?.badges ?? []).map((b) => b.slug));
  if (!data) {
    return (
      <div className="sz-surface mx-auto max-w-lg rounded-[1.5rem] p-8 text-center">
        <p className="sz-eyebrow text-brand">Progress</p>
        <h1 className="mt-2 font-display text-2xl font-semibold text-ink">
          Path not ready yet
        </h1>
        <p className="mt-2 text-base text-muted">
          Seed the English book to unlock skill scores and unit progress.
        </p>
        <Link href="/path" className="sz-btn sz-btn-primary mt-5 inline-flex">
          Open English path
          <ArrowRightIcon size={16} />
        </Link>
      </div>
    );
  }

  const { overview, avgSmartScore, weakSkills } = data;
  const continueUnit = overview.continueUnit;
  const xp = hud?.xp ?? 0;
  const level = hud?.level ?? 1;
  const intoNext = xp % 100;
  const levelPct = signedIn ? intoNext : 0;
  const needs = weakSkills.slice(0, 4);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5">
      <Reveal y={8}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="sz-eyebrow text-accent-deep">StudyZone · dig deeper</p>
            <h1 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
              {firstName ? `${firstName}'s progress` : "Your progress"}
            </h1>
            <p className="mt-1.5 max-w-xl text-base leading-relaxed text-muted">
              Skill score target is {SMART_SCORE_TARGET}. Fix weak skills, then
              push each unit toward clear.
            </p>
          </div>
          <Link
            href="/path"
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3.5 py-2 text-sm font-bold text-brand hover:bg-brand hover:text-white"
          >
            <PathIcon size={14} />
            English path
          </Link>
        </div>
      </Reveal>

      {/* Row 1 — This week + Momentum */}
      <div className="grid gap-4 lg:grid-cols-12 lg:items-stretch">
        <Reveal className="min-w-0 lg:col-span-8" y={8} delay={0.04}>
          <section className="sz-forest relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-brand-ink/30 p-5 shadow-[var(--shadow-pop)] sm:p-7">
            <p className="sz-eyebrow text-accent">This week</p>
            <h2 className="mt-2 max-w-xl font-display text-2xl font-semibold leading-tight sm:text-[2rem]">
              {signedIn
                ? continueUnit
                  ? "You’re climbing — keep the streak warm."
                  : "Path cleared — review to push toward 100."
                : "Sign in to save skill scores and XP."}
            </h2>
            <p className="mt-2.5 max-w-lg text-base leading-relaxed text-white/85">
              {signedIn
                ? needs.length > 0
                  ? "Practice the skills below first — they lift unit averages fastest."
                  : "Open a unit skill and practise until you hit the target."
                : "Progress still shows the book map; your scores sync when you log in."}
            </p>

            <div className="mt-6 flex flex-wrap gap-5">
              <RingStat
                progress={overview.averageProgress}
                label="Path done"
                value={`${overview.averageProgress}%`}
              />
              <RingStat
                progress={avgSmartScore}
                label="Avg skill score"
                value={String(avgSmartScore)}
              />
              <RingStat
                progress={levelPct}
                label={signedIn ? `Level ${level}` : "XP"}
                value={signedIn ? `${xp}` : "—"}
                sub={signedIn ? "XP" : undefined}
              />
            </div>

            {continueUnit ? (
              <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-white/15 bg-black/20 p-3.5 sm:flex-nowrap">
                <div className="relative h-14 w-14 shrink-0">
                  <ProgressRing
                    progress={continueUnit.progress}
                    size={56}
                    stroke={5}
                    trackClass="stroke-white/20"
                    fillClass="stroke-accent"
                  />
                  <div className="absolute inset-[8px] flex items-center justify-center rounded-full bg-white/15 text-base font-extrabold">
                    {continueUnit.number}
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="sz-eyebrow text-accent">Next up</p>
                  <p className="mt-0.5 truncate text-base font-bold leading-snug">
                    Unit {continueUnit.number} · {continueUnit.title}
                  </p>
                  <p className="mt-0.5 text-sm text-white/70">
                    {continueUnit.progress > 0
                      ? `${continueUnit.progress}% done — keep the run going`
                      : `Aim for skill score ${SMART_SCORE_TARGET}`}
                  </p>
                </div>
                <Link
                  href={`/path/${continueUnit.number}`}
                  className="sz-btn sz-btn-gold w-full shrink-0 sm:w-auto"
                >
                  Keep going
                  <ArrowRightIcon size={16} />
                </Link>
              </div>
            ) : null}
          </section>
        </Reveal>

        <Reveal className="min-w-0 lg:col-span-4" y={8} delay={0.06}>
          <section className="sz-surface flex h-full flex-col overflow-hidden rounded-[1.75rem] p-5 sm:p-6">
            <p className="sz-eyebrow text-brand">Momentum</p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
              Keep the run
            </h3>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <MiniStat
                icon={<FlameIcon size={16} />}
                value={signedIn ? `${hud?.currentStreak ?? 0}d` : "—"}
                label="Streak"
              />
              <MiniStat
                icon={<BoltIcon size={16} />}
                value={signedIn ? `+${hud?.weeklyXp ?? 0}` : "—"}
                label="Week XP"
              />
              <MiniStat
                icon={<TrophyIcon size={16} />}
                value={signedIn ? String(hud?.badges.length ?? 0) : "—"}
                label="Badges"
              />
            </div>

            <p className="sz-eyebrow mt-5 text-muted">XP bonuses</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <XpChip>+{XP_CORRECT} correct</XpChip>
              <XpChip>
                +{XP_SKILL_TARGET} skill {SMART_SCORE_TARGET}
              </XpChip>
              <XpChip>+{XP_UNIT_CLEAR} unit clear</XpChip>
            </div>

            <div className="mt-5">
              {!signedIn ? (
                <Link
                  href="/login?next=%2Fprogress"
                  className="sz-btn sz-btn-primary inline-flex w-full justify-center"
                >
                  Sign in to track
                </Link>
              ) : (
                <a
                  href="#badges"
                  className="inline-flex items-center gap-1 text-sm font-bold text-brand hover:underline"
                >
                  Trophy shelf
                  <ArrowRightIcon size={14} />
                </a>
              )}
            </div>
          </section>
        </Reveal>
      </div>

      {/* Row 2 — Needs work strip */}
      <Reveal y={8} delay={0.08}>
        <section className="sz-surface overflow-hidden rounded-[1.75rem] p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent-deep">
                <TargetIcon size={18} />
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold text-ink">
                  Needs work
                </h3>
                <p className="text-sm text-muted">
                  Under skill score {SMART_SCORE_TARGET} — practice these first.
                </p>
              </div>
            </div>
            <p className="rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-ink">
              {needs.length} skill{needs.length === 1 ? "" : "s"}
            </p>
          </div>

          {needs.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-line bg-paper-2/80 px-4 py-5 text-base text-muted">
              No weak skills yet. Open the path and practise a book exercise.
            </p>
          ) : (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {needs.map((s) => (
                <SkillCard key={`${s.unitNumber}-${s.skillKey}`} skill={s} />
              ))}
            </div>
          )}
        </section>
      </Reveal>

      {/* Row 3 — Units grid */}
      <Reveal y={8} delay={0.1}>
        <section className="sz-surface overflow-hidden rounded-[1.75rem] p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="sz-eyebrow text-brand">Units</p>
              <h3 className="mt-0.5 font-display text-2xl font-semibold text-ink">
                Skill score by unit
              </h3>
              <p className="text-sm text-muted">{overview.bookTitle}</p>
            </div>
            <p className="rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand">
              {overview.clearedCount}/{overview.units.length} cleared
            </p>
          </div>

          <ul className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {overview.units.map((u) => {
              const pct = u.cleared ? 100 : u.progress;
              const started = pct > 0 || u.cleared;
              return (
                <li key={u.id}>
                  <Link
                    href={`/path/${u.number}`}
                    className="flex h-full flex-col rounded-2xl border border-line bg-paper p-3.5 transition-colors hover:border-brand/40 hover:bg-brand-soft/30"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-sm font-extrabold text-brand">
                        {u.number}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          u.cleared
                            ? "bg-accent-soft text-ink"
                            : started
                              ? "bg-brand-soft text-brand"
                              : "bg-paper-2 text-muted"
                        }`}
                      >
                        {u.cleared
                          ? "Cleared"
                          : started
                            ? `Score ${pct}`
                            : "Not started"}
                      </span>
                    </div>
                    <p className="mt-3 line-clamp-2 min-h-[2.6em] text-sm font-bold leading-snug text-ink">
                      {u.title}
                    </p>
                    <div className="mt-auto pt-3">
                      <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-muted">
                        <span>Target {SMART_SCORE_TARGET}</span>
                        <span className="text-brand">
                          {u.cleared ? 100 : started ? pct : "—"}
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-bg-deep">
                        <span
                          className="block h-full rounded-full bg-gradient-to-r from-brand to-accent"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </Reveal>

      {/* Row 4 — full trophy shelf */}
      <Reveal y={8} delay={0.12}>
        <BadgeShelf badges={badges} earned={earned} signedIn={signedIn} />
      </Reveal>
    </div>
  );
}

function XpChip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-paper-2 px-2.5 py-1 text-xs font-bold text-ink">
      {children}
    </span>
  );
}

function RingStat({
  progress,
  label,
  value,
  sub,
}: {
  progress: number;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="text-center">
      <div className="relative mx-auto h-[5.75rem] w-[5.75rem]">
        <ProgressRing
          progress={progress}
          size={92}
          stroke={6}
          trackClass="stroke-white/20"
          fillClass="stroke-accent"
        />
        <div className="absolute inset-[11px] flex flex-col items-center justify-center rounded-full bg-black/20 leading-none">
          <span className="text-base font-extrabold text-white">
            {value.startsWith("+") || value === "—" ? (
              value
            ) : /^\d+$/.test(value) ? (
              <CountUp value={Number(value)} />
            ) : (
              value
            )}
          </span>
          {sub ? (
            <span className="mt-0.5 text-[10px] font-bold uppercase tracking-wide text-white/65">
              {sub}
            </span>
          ) : null}
        </div>
      </div>
      <p className="mt-2 text-xs font-semibold text-white/75">{label}</p>
    </div>
  );
}

function MiniStat({
  icon,
  value,
  label,
}: {
  icon: ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-2xl border border-line bg-paper-2/80 px-2 py-3 text-center">
      <div className="mb-1 flex justify-center text-brand">{icon}</div>
      <p className="text-base font-extrabold text-ink">{value}</p>
      <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-muted">
        {label}
      </p>
    </div>
  );
}

function SkillCard({ skill }: { skill: ProgressSkillRow }) {
  const href =
    skill.answeredCount > 0 || skill.smartScore > 0
      ? skill.practiceHref
      : skill.href;

  return (
    <div className="flex flex-col rounded-2xl border border-line bg-paper p-3.5">
      <div className="flex items-start justify-between gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-sm font-extrabold text-brand">
          {skill.unitNumber}
        </span>
        <span className="flex h-9 min-w-9 items-center justify-center rounded-xl bg-[#fde8e6] px-2 text-sm font-extrabold text-[#b42318]">
          {skill.smartScore > 0 ? skill.smartScore : "—"}
        </span>
      </div>
      <p className="mt-3 line-clamp-2 min-h-[2.6em] text-sm font-bold leading-snug text-ink">
        {skill.title}
      </p>
      <p className="mt-1 truncate text-xs text-muted sm:text-[13px]">
        {skill.answeredCount > 0
          ? `${skill.bookLabel} · ${skill.answeredCount} attempts`
          : `${skill.bookLabel} · start here`}
      </p>
      <Link
        href={href}
        className="sz-btn sz-btn-gold mt-4 w-full justify-center !py-2 text-sm"
      >
        {skill.answeredCount > 0 ? "Practice" : "Start"}
        <ArrowRightIcon size={14} />
      </Link>
    </div>
  );
}
