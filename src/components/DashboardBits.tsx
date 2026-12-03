"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import {
  ArrowRightIcon,
  BoltIcon,
  BookIcon,
  CheckIcon,
  FlameIcon,
  LockIcon,
  PathIcon,
  PencilIcon,
  StarIcon,
  TargetIcon,
  TrophyIcon,
} from "@/components/Icons";
import { HoverLift, PulseRing, Reveal } from "@/components/Motion";
import { ProgressRing, nodeState, type PathUnit } from "@/components/UnitPath";
import type { PathOverview } from "@/lib/pathOverview";
import type { PlayerHud } from "@/lib/player";
import { SMART_SCORE_TARGET } from "@/lib/smartScore";

export type DashboardBadge = {
  slug: string;
  title: string;
  description: string;
};

export type XpRules = { correct: number; skill: number; unit: number };

const SCENE_COUNT = 10;

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

/** Number that counts up on mount (static when reduced motion is on). */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const reduce = useReducedMotion();
  // Starts at 0 on server and client alike, so hydration always matches.
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (reduce) {
      mv.set(value);
      return;
    }
    mv.set(0);
    const controls = animate(mv, value, { duration: 0.9, ease: "easeOut" });
    return () => controls.stop();
  }, [mv, value, reduce]);

  return <motion.span>{text}</motion.span>;
}

function SectionCard({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`sz-surface scroll-mt-20 rounded-[1.5rem] p-4 sm:p-5 ${className}`}
    >
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Hero + Continue                                                     */
/* ------------------------------------------------------------------ */

function HeroContinue({
  firstName,
  overview,
}: {
  firstName: string | null;
  overview: PathOverview | null;
}) {
  const reduce = useReducedMotion();
  const unit = overview?.continueUnit ?? null;
  const started = (unit?.progress ?? 0) > 0;
  const sceneNo = unit && unit.number <= SCENE_COUNT ? unit.number : 1;

  return (
    <section className="sz-forest relative h-full overflow-hidden rounded-[1.75rem] border border-brand-ink/30 p-5 shadow-[var(--shadow-pop)] sm:p-7">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_14rem] md:items-center">
        <div className="min-w-0">
          <p className="sz-eyebrow text-accent">StudyZone · Class 10 English</p>
          <h1 className="mt-2 font-display text-3xl font-semibold leading-[1.1] sm:text-[2.6rem]">
            {firstName ? (
              <>Welcome back, {firstName}.</>
            ) : (
              <>English that teaches back.</>
            )}
          </h1>
          <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-white/85">
            {firstName
              ? "Pick up where you left off — your next win is one lesson away."
              : "Learn each chapter with clear diagrams, practise to a Skill score, and get short answers checked with AI — all from your PTB textbook."}
          </p>

          {unit ? (
            <div className="mt-5 flex flex-wrap items-center gap-3.5 rounded-2xl border border-white/15 bg-black/20 p-3.5 sm:flex-nowrap">
              <div className="relative h-16 w-16 shrink-0">
                <ProgressRing
                  progress={unit.progress}
                  size={64}
                  stroke={6}
                  trackClass="stroke-white/20"
                  fillClass="stroke-accent"
                />
                <div className="absolute inset-[9px] flex items-center justify-center rounded-full bg-white/15 text-lg font-extrabold">
                  {unit.number}
                </div>
              </div>
              <div className="min-w-0 flex-1 basis-40">
                <p className="sz-eyebrow text-accent">
                  {started ? "Continue" : "Start here"}
                </p>
                <p className="mt-0.5 line-clamp-2 text-base font-bold leading-snug">
                  Unit {unit.number} · {unit.title}
                </p>
                <p className="mt-0.5 text-xs text-white/70">
                  {started
                    ? `${unit.progress}% done — keep the run going`
                    : `Learn the key ideas, then practise to Skill score ${SMART_SCORE_TARGET}`}
                </p>
              </div>
              <Link
                href={`/path/${unit.number}`}
                className="sz-btn sz-btn-gold relative w-full shrink-0 sm:w-auto"
              >
                <PulseRing
                  className="rounded-2xl border-2 border-accent"
                  scale={1.1}
                />
                {started ? "Continue" : "Start unit"}
                <ArrowRightIcon size={16} />
              </Link>
            </div>
          ) : overview ? (
            <div className="mt-5 rounded-2xl border border-accent/50 bg-black/20 p-3.5">
              <p className="sz-eyebrow text-accent">Path complete</p>
              <p className="mt-0.5 text-sm font-semibold">
                Every unit cleared. Review any unit to push toward 100.
              </p>
            </div>
          ) : null}

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/path"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-white underline-offset-4 hover:underline"
            >
              <PathIcon size={16} />
              {unit ? "See the full path" : "Open English path"}
            </Link>
            {!firstName ? (
              <Link
                href="/signup?next=%2Fpath"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-accent underline-offset-4 hover:underline"
              >
                Create a free account
                <ArrowRightIcon size={14} />
              </Link>
            ) : null}
          </div>
        </div>

        {/* Scene card of the unit you are about to open */}
        <motion.div
          className="relative mx-auto hidden w-full max-w-[14rem] md:block"
          animate={reduce ? undefined : { y: [0, -7, 0], rotate: [3, 2, 3] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ rotate: 3 }}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] border-4 border-paper bg-brand-ink shadow-[0_18px_40px_rgba(0,0,0,0.4)]">
            <Image
              src={`/unit-scenes/unit-${sceneNo}-scene.jpg`}
              alt=""
              fill
              sizes="224px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pt-10">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                Unit {sceneNo}
              </p>
              <p className="line-clamp-2 text-sm font-bold leading-snug text-white">
                {unit?.title ?? "Start your path"}
              </p>
            </div>
          </div>
          <span className="absolute -left-3 -top-3 flex h-10 w-10 -rotate-12 items-center justify-center rounded-full bg-accent text-ink shadow-[0_3px_0_var(--accent-deep)]">
            <StarIcon size={20} fill="currentColor" strokeWidth={1.5} />
          </span>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* XP — Glass Night                                                    */
/* ------------------------------------------------------------------ */

function XpPanel({
  signedIn,
  hud,
  xpRules,
}: {
  signedIn: boolean;
  hud: PlayerHud | null;
  xpRules: XpRules;
}) {
  const rules = [
    { xp: xpRules.correct, label: "every correct answer" },
    { xp: xpRules.skill, label: `a skill hits Skill score ${SMART_SCORE_TARGET}` },
    { xp: xpRules.unit, label: "a whole unit cleared" },
  ];

  const xp = hud?.xp ?? 0;
  const level = hud?.level ?? 1;
  const intoNext = xp % 100;

  return (
    <section className="glass-night relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="sz-eyebrow text-accent">
          {signedIn ? "Your XP" : "XP · streaks · badges"}
        </p>
        <Link
          href="/progress#badges"
          className="text-[11px] font-bold text-night-muted hover:text-night-ink"
        >
          Badges →
        </Link>
      </div>

      <div className="mt-3.5 flex items-center gap-4">
        <div className="relative h-20 w-20 shrink-0">
          <ProgressRing
            progress={signedIn ? intoNext : 0}
            size={80}
            stroke={7}
            trackClass="stroke-white/15"
            fillClass="stroke-accent"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
            <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-night-muted">
              Level
            </span>
            <span className="mt-0.5 font-display text-3xl font-semibold text-accent">
              {level}
            </span>
          </div>
        </div>
        <div className="min-w-0">
          {signedIn ? (
            <>
              <p className="font-display text-4xl font-semibold leading-none">
                <CountUp value={xp} />
                <span className="ml-1.5 text-base font-medium text-night-muted">
                  XP
                </span>
              </p>
              <p className="mt-1.5 text-xs text-night-muted">
                {100 - intoNext} XP to level {level + 1}
              </p>
            </>
          ) : (
            <>
              <p className="font-display text-2xl font-semibold leading-tight">
                Level up as you learn
              </p>
              <p className="mt-1 text-xs text-night-muted">
                Free student account. Progress saves everywhere.
              </p>
            </>
          )}
        </div>
      </div>

      {signedIn ? (
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            {
              k: "Streak",
              v: `${hud?.currentStreak ?? 0}d`,
              icon: <FlameIcon size={14} className="text-accent" fill="currentColor" />,
            },
            {
              k: "Best",
              v: `${hud?.longestStreak ?? 0}d`,
              icon: <TrophyIcon size={14} className="text-accent" />,
            },
            {
              k: "This week",
              v: `+${hud?.weeklyXp ?? 0}`,
              icon: <BoltIcon size={14} className="text-accent" fill="currentColor" />,
            },
          ].map((t) => (
            <div key={t.k} className="glass-night-tile rounded-xl px-2.5 py-2">
              <p className="flex items-center gap-1.5 text-base font-extrabold leading-none">
                {t.icon}
                {t.v}
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-night-muted">
                {t.k}
              </p>
            </div>
          ))}
        </div>
      ) : null}

      <ul className="mt-4 grid grid-cols-1 gap-1.5">
        {rules.map((r) => (
          <li
            key={r.label}
            className="flex items-center gap-2.5 text-xs text-night-muted"
          >
            <span className="inline-flex min-w-[3.25rem] justify-center rounded-lg bg-accent/15 px-1.5 py-1 text-[11px] font-extrabold text-accent ring-1 ring-accent/30">
              +{r.xp} XP
            </span>
            {r.label}
          </li>
        ))}
      </ul>

      {!signedIn ? (
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          <Link href="/signup?next=%2F" className="sz-btn sz-btn-gold flex-1">
            Sign up free
          </Link>
          <Link
            href="/login?next=%2F"
            className="sz-btn flex-1 bg-white/10 text-night-ink ring-1 ring-night-line hover:bg-white/20"
          >
            Log in
          </Link>
        </div>
      ) : null}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Stat strip                                                          */
/* ------------------------------------------------------------------ */

type Stat = {
  label: string;
  value: number;
  suffix?: string;
  note: string;
  icon: ReactNode;
  tone: "brand" | "gold";
};

function StatStrip({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:col-span-12 lg:grid-cols-4">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={0.12 + i * 0.05}>
          <div className="sz-surface flex h-full items-center gap-3 rounded-2xl px-3.5 py-3">
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                s.tone === "gold"
                  ? "bg-accent-soft text-accent-deep"
                  : "bg-brand-soft text-brand"
              }`}
            >
              {s.icon}
            </span>
            <div className="min-w-0">
              <p className="font-display text-2xl font-semibold leading-none text-ink">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1 truncate text-[11px] font-bold uppercase tracking-wide text-muted">
                {s.label}
              </p>
              <p className="truncate text-[11px] text-muted/90">{s.note}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Path preview                                                        */
/* ------------------------------------------------------------------ */

function PathPreview({ overview }: { overview: PathOverview }) {
  const { units, continueUnit } = overview;

  return (
    <SectionCard>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="sz-eyebrow text-brand">Your path</p>
          <h2 className="mt-0.5 font-display text-xl font-semibold text-ink sm:text-2xl">
            {overview.bookTitle}
          </h2>
        </div>
        <Link
          href="/path"
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-xs font-bold text-brand hover:bg-brand hover:text-white"
        >
          Open full path
          <ArrowRightIcon size={14} />
        </Link>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-bg-deep">
          <motion.div
            className="h-full origin-left rounded-full bg-gradient-to-r from-brand to-[#2aa37a]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: overview.averageProgress / 100 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.25 }}
          />
        </div>
        <p className="text-xs font-bold text-ink">
          {overview.clearedCount}/{units.length} cleared
        </p>
      </div>

      <ol className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {units.map((u, i) => (
          <li key={u.id}>
            <PreviewTile
              unit={u}
              state={nodeState(u, i, units, continueUnit?.id ?? null)}
            />
          </li>
        ))}
      </ol>
    </SectionCard>
  );
}

function PreviewTile({
  unit: u,
  state,
}: {
  unit: PathUnit;
  state: ReturnType<typeof nodeState>;
}) {
  const isCurrent = state === "current";
  const disc =
    state === "cleared"
      ? "bg-accent text-ink"
      : isCurrent
        ? "bg-brand text-white"
        : state === "started"
          ? "bg-brand-soft text-brand"
          : "bg-bg-deep text-muted";
  const tag =
    state === "cleared"
      ? "Cleared"
      : isCurrent
        ? u.progress > 0
          ? "Continue"
          : "Start here"
        : state === "started"
          ? "In progress"
          : "Up next";

  return (
    <HoverLift lift={2}>
      <Link
        href={`/path/${u.number}`}
        className={`flex items-center gap-3 rounded-2xl border px-2.5 py-2 transition-colors hover:border-brand/45 ${
          isCurrent
            ? "border-brand/50 bg-brand-soft/60"
            : state === "cleared"
              ? "border-accent/50 bg-accent-soft/50"
              : "border-line bg-paper"
        }`}
      >
        <span className="relative block h-11 w-11 shrink-0">
          {isCurrent ? (
            <PulseRing className="rounded-full border-2 border-brand" />
          ) : null}
          <ProgressRing
            progress={u.cleared ? 100 : u.progress}
            size={44}
            stroke={4}
            trackClass="stroke-ink/10"
            fillClass={state === "cleared" ? "stroke-accent-deep" : "stroke-brand"}
          />
          <span
            className={`absolute inset-[6px] flex items-center justify-center rounded-full text-sm font-extrabold ${disc}`}
          >
            {state === "cleared" ? (
              <StarIcon size={15} fill="currentColor" strokeWidth={1.5} />
            ) : (
              u.number
            )}
          </span>
        </span>
        <span className="min-w-0 flex-1">
          <span
            className={`block text-[10px] font-extrabold uppercase tracking-wide ${
              isCurrent
                ? "text-brand"
                : state === "cleared"
                  ? "text-accent-deep"
                  : "text-muted"
            }`}
          >
            Unit {u.number} · {tag}
          </span>
          <span className="block truncate text-[13px] font-bold text-ink">
            {u.title}
          </span>
        </span>
        <span className="shrink-0 text-xs font-bold text-muted">
          {u.cleared ? 100 : u.progress}%
        </span>
      </Link>
    </HoverLift>
  );
}

/* ------------------------------------------------------------------ */
/* Badges + how it works                                               */
/* ------------------------------------------------------------------ */

/** Full trophy list — used on Progress. */
export function BadgeShelf({
  badges,
  earned,
  signedIn,
  id = "badges",
}: {
  badges: DashboardBadge[];
  earned: Set<string>;
  signedIn: boolean;
  id?: string;
}) {
  const earnedCount = badges.filter((b) => earned.has(b.slug)).length;

  return (
    <SectionCard id={id}>
      <div className="flex items-end justify-between gap-2">
        <div>
          <p className="sz-eyebrow text-accent-deep">Badges</p>
          <h2 className="mt-0.5 font-display text-xl font-semibold text-ink">
            Trophy shelf
          </h2>
        </div>
        {badges.length > 0 ? (
          <p className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-bold text-ink">
            {earnedCount}/{badges.length}
          </p>
        ) : null}
      </div>

      {badges.length === 0 ? (
        <p className="mt-3 text-sm text-muted">
          Badges appear here as you practise.
        </p>
      ) : (
        <ul className="mt-3 grid grid-cols-1 gap-2">
          {badges.map((b) => {
            const has = earned.has(b.slug);
            return (
              <li
                key={b.slug}
                className={`flex items-center gap-3 rounded-2xl border px-2.5 py-2 ${
                  has
                    ? "border-accent/60 bg-accent-soft/60"
                    : "border-line bg-paper-2/70"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    has
                      ? "bg-accent text-ink shadow-[0_3px_0_var(--accent-deep)]"
                      : "bg-bg-deep text-muted"
                  }`}
                >
                  {has ? <TrophyIcon size={18} /> : <LockIcon size={16} />}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block truncate text-sm font-bold ${has ? "text-ink" : "text-ink/70"}`}
                  >
                    {b.title}
                  </span>
                  <span className="block text-xs leading-snug text-muted sm:text-[13px]">
                    {b.description}
                  </span>
                </span>
                {has ? (
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ok text-white">
                    <CheckIcon size={12} strokeWidth={3} />
                  </span>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}

      {!signedIn ? (
        <p className="mt-3 text-xs text-muted">
          <Link
            href="/signup?next=%2Fprogress%23badges"
            className="font-bold text-brand hover:underline"
          >
            Sign up
          </Link>{" "}
          to start collecting.
        </p>
      ) : null}
    </SectionCard>
  );
}

/** Compact dashboard strip — count, latest badge, link to full shelf. */
function BadgePeek({
  badges,
  earned,
  signedIn,
}: {
  badges: DashboardBadge[];
  earned: Set<string>;
  signedIn: boolean;
}) {
  const earnedCount = badges.filter((b) => earned.has(b.slug)).length;
  const latest =
    badges.find((b) => earned.has(b.slug)) ??
    badges[0] ??
    null;
  const latestEarned = latest ? earned.has(latest.slug) : false;

  return (
    <SectionCard>
      <div className="flex items-end justify-between gap-2">
        <div>
          <p className="sz-eyebrow text-accent-deep">Badges</p>
          <h2 className="mt-0.5 font-display text-xl font-semibold text-ink">
            Trophy shelf
          </h2>
        </div>
        {badges.length > 0 ? (
          <p className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-bold text-ink">
            {earnedCount}/{badges.length}
          </p>
        ) : null}
      </div>

      {latest ? (
        <div
          className={`mt-3 flex items-center gap-3 rounded-2xl border px-2.5 py-2.5 ${
            latestEarned
              ? "border-accent/60 bg-accent-soft/60"
              : "border-line bg-paper-2/70"
          }`}
        >
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
              latestEarned
                ? "bg-accent text-ink shadow-[0_3px_0_var(--accent-deep)]"
                : "bg-bg-deep text-muted"
            }`}
          >
            {latestEarned ? <TrophyIcon size={18} /> : <LockIcon size={16} />}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-bold text-ink">
              {latestEarned ? latest.title : "Next up"}
            </span>
            <span className="block truncate text-[11px] text-muted">
              {latestEarned
                ? latest.description
                : latest.title + " — " + latest.description}
            </span>
          </span>
        </div>
      ) : (
        <p className="mt-3 text-sm text-muted">Practise to unlock badges.</p>
      )}

      {badges.length > 0 ? (
        <div className="mt-3 flex items-center gap-1.5" aria-hidden>
          {badges.map((b) => {
            const has = earned.has(b.slug);
            return (
              <span
                key={b.slug}
                title={b.title}
                className={`flex h-8 w-8 items-center justify-center rounded-full ${
                  has
                    ? "bg-accent text-ink shadow-[0_2px_0_var(--accent-deep)]"
                    : "bg-bg-deep text-muted/70"
                }`}
              >
                {has ? <TrophyIcon size={14} /> : <LockIcon size={12} />}
              </span>
            );
          })}
        </div>
      ) : null}

      <Link
        href="/progress#badges"
        className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand hover:underline"
      >
        See all badges
        <ArrowRightIcon size={12} />
      </Link>

      {!signedIn ? (
        <p className="mt-2 text-xs text-muted">
          <Link href="/signup?next=%2Fprogress%23badges" className="font-bold text-brand hover:underline">
            Sign up
          </Link>{" "}
          to start collecting.
        </p>
      ) : null}
    </SectionCard>
  );
}

function HowItWorks() {
  const steps = [
    {
      k: "Learn",
      v: "Scene, summary and diagrams before you drill.",
      icon: <BookIcon size={18} />,
    },
    {
      k: "Practise",
      v: `Book MCQs until your Skill score hits ${SMART_SCORE_TARGET}.`,
      icon: <TargetIcon size={18} />,
    },
    {
      k: "Write",
      v: "Short answers with a model key and AI feedback.",
      icon: <PencilIcon size={18} />,
    },
  ];

  return (
    <SectionCard>
      <p className="sz-eyebrow text-brand">How it works</p>
      <ol className="mt-3 grid gap-3 sm:grid-cols-3">
        {steps.map((s, i) => (
          <li
            key={s.k}
            className="flex items-start gap-3 rounded-2xl bg-paper-2 px-3 py-2.5"
          >
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
              {s.icon}
              <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[9px] font-extrabold text-ink">
                {i + 1}
              </span>
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-bold text-ink">{s.k}</span>
              <span className="block text-xs leading-snug text-muted">{s.v}</span>
            </span>
          </li>
        ))}
      </ol>
    </SectionCard>
  );
}

/* ------------------------------------------------------------------ */
/* Dashboard                                                           */
/* ------------------------------------------------------------------ */

export function Dashboard({
  userName,
  overview,
  hud,
  badges,
  xpRules,
}: {
  /** null = signed out */
  userName: string | null;
  overview: PathOverview | null;
  hud: PlayerHud | null;
  badges: DashboardBadge[];
  xpRules: XpRules;
}) {
  const signedIn = userName !== null;
  const firstName = signedIn
    ? userName.trim().split(/\s+/)[0] || "student"
    : null;
  const earned = new Set((hud?.badges ?? []).map((b) => b.slug));

  const stats: Stat[] = signedIn
    ? [
        {
          label: "Units cleared",
          value: overview?.clearedCount ?? 0,
          note: `of ${overview?.units.length ?? 0} on the path`,
          icon: <StarIcon size={18} />,
          tone: "gold",
        },
        {
          label: "Path progress",
          value: overview?.averageProgress ?? 0,
          suffix: "%",
          note: "average across units",
          icon: <PathIcon size={18} />,
          tone: "brand",
        },
        {
          label: "Day streak",
          value: hud?.currentStreak ?? 0,
          note: `best ${hud?.longestStreak ?? 0} days`,
          icon: <FlameIcon size={18} />,
          tone: "gold",
        },
        {
          label: "XP this week",
          value: hud?.weeklyXp ?? 0,
          note: `${hud?.xp ?? 0} XP all time`,
          icon: <BoltIcon size={18} />,
          tone: "brand",
        },
      ]
    : [
        {
          label: "Units",
          value: overview?.units.length ?? 10,
          note: "the whole textbook",
          icon: <PathIcon size={18} />,
          tone: "brand",
        },
        {
          label: "Book exercises",
          value: overview?.exerciseCount ?? 0,
          note: "reading to writing",
          icon: <BookIcon size={18} />,
          tone: "gold",
        },
        {
          label: "Skill score goal",
          value: SMART_SCORE_TARGET,
          note: "per exercise",
          icon: <TargetIcon size={18} />,
          tone: "brand",
        },
        {
          label: "XP per answer",
          value: xpRules.correct,
          suffix: " XP",
          note: "when you get it right",
          icon: <BoltIcon size={18} />,
          tone: "gold",
        },
      ];

  return (
    <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-4 lg:grid-cols-12">
      <Reveal className="lg:col-span-8">
        <HeroContinue firstName={firstName} overview={overview} />
      </Reveal>
      <Reveal className="lg:col-span-4" delay={0.06}>
        <XpPanel signedIn={signedIn} hud={hud} xpRules={xpRules} />
      </Reveal>

      <StatStrip stats={stats} />

      <Reveal
        className="grid grid-cols-1 content-start gap-4 lg:col-span-8"
        delay={0.2}
      >
        {overview ? (
          <PathPreview overview={overview} />
        ) : (
          <SectionCard>
            <p className="sz-eyebrow text-brand">Your path</p>
            <h2 className="mt-0.5 font-display text-xl font-semibold text-ink">
              The path is not loaded yet
            </h2>
            <p className="mt-2 text-sm text-muted">
              We could not load the English book right now. Try the path page,
              or refresh in a moment.
            </p>
            <Link href="/path" className="sz-btn sz-btn-primary mt-4">
              Open English path
              <ArrowRightIcon size={16} />
            </Link>
          </SectionCard>
        )}
        <HowItWorks />
      </Reveal>

      <Reveal className="lg:col-span-4" delay={0.26}>
        <BadgePeek badges={badges} earned={earned} signedIn={signedIn} />
      </Reveal>
    </div>
  );
}
