"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import { AuthBar, type InitialUser } from "@/components/AuthBar";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  CloseIcon,
  FlameIcon,
  HomeIcon,
  LogoMark,
  LogoutIcon,
  MenuIcon,
  PathIcon,
  TargetIcon,
  TrophyIcon,
} from "@/components/Icons";
import { EASE_OUT, PulseRing } from "@/components/Motion";
import { PlayerHudBar, usePlayerHud } from "@/components/PlayerHud";
import { signOut } from "@/lib/auth-client";
import { getExerciseDef } from "@/lib/bookExercises";
import type { PlayerHud } from "@/lib/player";
import {
  LAST_UNIT_KEY,
  SIDEBAR_COLLAPSED_KEY,
  clearShellUnit,
  getStored,
  parseShellUnit,
  setStored,
  useStored,
  type ShellUnit,
} from "@/lib/shellStore";

/* ------------------------------------------------------------------ */
/* Routing helpers                                                     */
/* ------------------------------------------------------------------ */

type Crumb = { label: string; href?: string };

/** Auth pages bring their own full-bleed layout — no sidebar / top bar. */
function isBareRoute(pathname: string) {
  return pathname === "/login" || pathname === "/signup";
}

function crumbsFor(pathname: string): Crumb[] {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return [{ label: "Dashboard" }];

  if (parts[0] === "path") {
    const crumbs: Crumb[] = [{ label: "English path", href: "/path" }];
    const [, unit, skillKey, leaf] = parts;
    if (unit) {
      crumbs.push({ label: `Unit ${unit}`, href: `/path/${unit}` });
    }
    if (unit && skillKey) {
      const def = getExerciseDef(skillKey);
      crumbs.push({
        label: def?.title ?? "Learn",
        href: `/path/${unit}/${skillKey}`,
      });
    }
    if (leaf === "practice") crumbs.push({ label: "Practice" });
    // Last crumb is the current page — never a link.
    crumbs[crumbs.length - 1] = { label: crumbs[crumbs.length - 1]!.label };
    return crumbs;
  }

  if (parts[0] === "practice") {
    return [{ label: "English path", href: "/path" }, { label: "Practice" }];
  }

  if (parts[0] === "progress") {
    return [{ label: "Progress" }];
  }

  return [{ label: "StudyZone", href: "/" }, { label: "Page" }];
}

const NAV = [
  {
    href: "/",
    label: "Dashboard",
    Icon: HomeIcon,
    isActive: (p: string) => p === "/",
  },
  {
    href: "/path",
    label: "English path",
    Icon: PathIcon,
    isActive: (p: string) => p.startsWith("/path") || p.startsWith("/practice"),
  },
  {
    href: "/progress",
    label: "Progress",
    Icon: TargetIcon,
    isActive: (p: string) => p.startsWith("/progress"),
  },
  {
    href: "/progress#badges",
    label: "Badges & XP",
    Icon: TrophyIcon,
    isActive: () => false,
  },
] as const;

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */

/**
 * App chrome: collapsible forest sidebar + top bar with XP HUD and account.
 * Mounted once in the root layout so it persists across navigations.
 */
export function AppShell({
  children,
  initialUser = null,
}: {
  children: ReactNode;
  initialUser?: InitialUser;
}) {
  const pathname = usePathname() || "/";

  return (
    <MotionConfig reducedMotion="user">
      {isBareRoute(pathname) ? (
        children
      ) : (
        <ShellChrome pathname={pathname} initialUser={initialUser}>
          {children}
        </ShellChrome>
      )}
    </MotionConfig>
  );
}

/**
 * Pages drop this in to tell the sidebar which unit "Continue" should open.
 * Pass `null` when there is nothing left to continue (path complete).
 * Renders nothing; remembered on this device between visits.
 */
export function ShellContinueUnit({ unit }: { unit: ShellUnit | null }) {
  const number = unit?.number;
  const title = unit?.title;
  const progress = unit?.progress;

  useEffect(() => {
    if (number == null || title == null) {
      setStored(LAST_UNIT_KEY, null);
      return;
    }
    // Learn / practice pages do not know the unit's progress — keep the last known value.
    const prev = parseShellUnit(getStored(LAST_UNIT_KEY));
    const kept =
      progress ?? (prev?.number === number ? prev.progress : undefined);
    setStored(
      LAST_UNIT_KEY,
      JSON.stringify({ number, title, progress: kept }),
    );
  }, [number, title, progress]);

  return null;
}

/* ------------------------------------------------------------------ */
/* Chrome                                                              */
/* ------------------------------------------------------------------ */

function ShellChrome({
  children,
  pathname,
  initialUser,
}: {
  children: ReactNode;
  pathname: string;
  initialUser: InitialUser;
}) {
  const { hud, loggedIn, isPending } = usePlayerHud();
  const collapsed = useStored(SIDEBAR_COLLAPSED_KEY) === "1";
  const unitRaw = useStored(LAST_UNIT_KEY);
  const unit = useMemo(() => parseShellUnit(unitRaw), [unitRaw]);

  const [drawerOpen, setDrawerOpen] = useState(false);
  // Only animate the width after a real toggle (not on the first paint).
  const [animateWidth, setAnimateWidth] = useState(false);

  const signedIn = loggedIn || (isPending && Boolean(initialUser));
  const crumbs = crumbsFor(pathname);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  const toggleCollapsed = () => {
    setAnimateWidth(true);
    setStored(SIDEBAR_COLLAPSED_KEY, collapsed ? null : "1");
  };

  const sidebarProps = {
    pathname,
    unit,
    hud,
    signedIn,
    onToggleCollapsed: toggleCollapsed,
  };

  return (
    <div className="flex min-h-dvh w-full">
      {/* Desktop sidebar — collapse control lives inside the panel */}
      <aside
        className={`sz-forest sticky top-0 z-40 hidden h-dvh shrink-0 border-r border-black/25 lg:block ${
          animateWidth ? "transition-[width] duration-200 ease-out" : ""
        }`}
        style={{
          width: collapsed
            ? "var(--shell-sidebar-collapsed)"
            : "var(--shell-sidebar)",
        }}
        aria-label="Main navigation"
      >
        <SidebarBody {...sidebarProps} collapsed={collapsed} pillId="nav-pill" />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawerOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
            <motion.button
              type="button"
              aria-label="Close menu"
              className="absolute inset-0 h-full w-full cursor-default bg-brand-ink/55 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              className="sz-forest absolute inset-y-0 left-0 w-[17rem] max-w-[86vw] shadow-2xl"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
            >
              <button
                type="button"
                autoFocus
                onClick={() => setDrawerOpen(false)}
                className="absolute right-2.5 top-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20"
                aria-label="Close menu"
              >
                <CloseIcon size={18} />
              </button>
              <SidebarBody
                {...sidebarProps}
                collapsed={false}
                pillId="nav-pill-drawer"
                onNavigate={() => setDrawerOpen(false)}
                showSignOut={signedIn}
              />
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header
          className="sticky top-0 z-30 flex items-center gap-2 border-b border-line bg-paper/85 px-3 backdrop-blur-md sm:gap-3 sm:px-5 lg:pl-5"
          style={{ height: "var(--shell-topbar)" }}
        >
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-paper text-ink lg:hidden"
            aria-label="Open menu"
          >
            <MenuIcon size={18} />
          </button>

          <TopBarCrumbs crumbs={crumbs} />

          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <PlayerHudBar hud={hud} compact />
            <AuthBar initialUser={initialUser} />
          </div>
        </header>

        <main className="flex-1 px-3.5 py-5 sm:px-6 lg:px-8 lg:py-7">
          {children}
        </main>
      </div>
    </div>
  );
}

function TopBarCrumbs({ crumbs }: { crumbs: Crumb[] }) {
  const parent = crumbs.length > 1 ? crumbs[crumbs.length - 2] : null;
  const reduce = useReducedMotion();
  const current = crumbs[crumbs.length - 1]?.label ?? "";

  return (
    <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5">
      {parent?.href ? (
        <Link
          href={parent.href}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-brand hover:bg-brand-soft md:hidden"
          aria-label={`Back to ${parent.label}`}
        >
          <ChevronLeftIcon size={18} />
        </Link>
      ) : null}

      <ol className="flex min-w-0 items-center gap-1.5">
        {crumbs.slice(0, -1).map((c, i) => (
          <li
            key={`${c.label}-${i}`}
            className="hidden min-w-0 items-center gap-1.5 md:flex"
          >
            {i > 0 ? (
              <span className="text-muted/60" aria-hidden>
                /
              </span>
            ) : null}
            {c.href ? (
              <Link
                href={c.href}
                className="truncate rounded-md px-1 text-xs font-semibold text-muted hover:text-brand"
              >
                {c.label}
              </Link>
            ) : (
              <span className="truncate px-1 text-xs font-semibold text-muted">
                {c.label}
              </span>
            )}
          </li>
        ))}

        {crumbs.length > 1 ? (
          <li className="hidden items-center md:flex" aria-hidden>
            <span className="text-muted/60">/</span>
          </li>
        ) : null}

        <li className="relative min-w-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={current}
              aria-current="page"
              className="relative inline-block max-w-[min(52vw,22rem)] truncate px-1 pb-1 font-display text-[1.35rem] font-semibold leading-none tracking-tight text-ink sm:text-[1.45rem]"
              initial={
                reduce ? false : { opacity: 0, y: 8, filter: "blur(5px)" }
              }
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={
                reduce
                  ? undefined
                  : { opacity: 0, y: -6, filter: "blur(4px)" }
              }
              transition={{ duration: 0.38, ease: EASE_OUT }}
            >
              {current}
              <motion.span
                aria-hidden
                className="absolute bottom-0 left-1 h-[3px] w-[calc(100%-0.5rem)] origin-left rounded-full bg-gradient-to-r from-accent via-accent to-accent/20"
                initial={reduce ? false : { scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{
                  duration: 0.45,
                  delay: reduce ? 0 : 0.12,
                  ease: EASE_OUT,
                }}
              />
            </motion.span>
          </AnimatePresence>
        </li>
      </ol>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Sidebar                                                             */
/* ------------------------------------------------------------------ */

function SidebarBody({
  pathname,
  unit,
  hud,
  signedIn,
  collapsed,
  pillId,
  onNavigate,
  onToggleCollapsed,
  showSignOut = false,
}: {
  pathname: string;
  unit: ShellUnit | null;
  hud: PlayerHud | null;
  signedIn: boolean;
  collapsed: boolean;
  pillId: string;
  onNavigate?: () => void;
  onToggleCollapsed?: () => void;
  showSignOut?: boolean;
}) {
  const router = useRouter();

  return (
    <div className="flex h-full flex-col gap-3 overflow-y-auto overflow-x-hidden px-3 pb-3 pt-3">
      {collapsed && onToggleCollapsed ? (
        <button
          type="button"
          onClick={onToggleCollapsed}
          className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20"
          aria-label="Show sidebar"
          title="Show sidebar"
        >
          <MenuIcon size={18} />
        </button>
      ) : (
        <div className="flex h-10 items-center justify-between gap-1">
          <Link
            href="/"
            onClick={onNavigate}
            className="flex min-w-0 items-center gap-2.5 rounded-xl px-1"
            aria-label="StudyZone home"
          >
            <LogoMark size={34} />
            <span className="min-w-0 leading-none">
              <span className="block font-display text-[1.35rem] font-semibold tracking-tight text-white">
                StudyZone
              </span>
              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.18em] text-white/55">
                Class 10 · English
              </span>
            </span>
          </Link>

          {onToggleCollapsed ? (
            <button
              type="button"
              onClick={onToggleCollapsed}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white"
              aria-label="Hide sidebar"
              title="Hide sidebar"
            >
              <ChevronLeftIcon size={16} />
            </button>
          ) : null}
        </div>
      )}

      <nav className="mt-1 grid gap-1" aria-label="Sections">
        {NAV.map(({ href, label, Icon, isActive }) => {
          const active = isActive(pathname);
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              title={collapsed ? label : undefined}
              className={`relative flex h-10 items-center rounded-xl text-[13px] font-bold transition-colors ${
                collapsed ? "justify-center" : "gap-3 px-3"
              } ${
                active
                  ? "text-brand-ink"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              {active ? (
                <motion.span
                  layoutId={pillId}
                  className="absolute inset-0 rounded-xl bg-paper shadow-[0_3px_0_rgba(0,0,0,0.25)]"
                  transition={{ type: "spring", stiffness: 500, damping: 38 }}
                />
              ) : null}
              <Icon size={18} className="relative z-10 shrink-0" />
              {!collapsed ? (
                <span className="relative z-10 truncate">{label}</span>
              ) : (
                <span className="sr-only">{label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <AnimatePresence initial={false}>
        {unit ? (
          <motion.div
            key="continue"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <SidebarContinue
              unit={unit}
              collapsed={collapsed}
              onNavigate={onNavigate}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="mt-auto grid gap-2">
        <SidebarXp
          hud={hud}
          signedIn={signedIn}
          collapsed={collapsed}
          pathname={pathname}
          onNavigate={onNavigate}
        />
        {showSignOut ? (
          <button
            type="button"
            onClick={async () => {
              onNavigate?.();
              await signOut();
              clearShellUnit();
              router.refresh();
            }}
            className="flex h-10 items-center gap-3 rounded-xl px-3 text-[13px] font-bold text-white/75 hover:bg-white/10 hover:text-white"
          >
            <LogoutIcon size={18} />
            Sign out
          </button>
        ) : null}
        {!collapsed ? (
          <p className="px-1 text-[10px] font-medium leading-relaxed text-white/45">
            Punjab Textbook Board · every question from your book
          </p>
        ) : null}
      </div>
    </div>
  );
}

function SidebarContinue({
  unit,
  collapsed,
  onNavigate,
}: {
  unit: ShellUnit;
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const href = `/path/${unit.number}`;
  // Unknown progress means the student opened this unit — treat as in progress.
  const started = unit.progress == null || unit.progress > 0;

  if (collapsed) {
    return (
      <Link
        href={href}
        onClick={onNavigate}
        title={`Continue · Unit ${unit.number}`}
        aria-label={`Continue Unit ${unit.number}: ${unit.title}`}
        className="relative mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-accent text-sm font-extrabold text-ink shadow-[0_3px_0_var(--accent-deep)]"
      >
        <PulseRing />
        {unit.number}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="group block rounded-2xl border border-accent/45 bg-black/20 p-3 transition-colors hover:bg-black/30"
    >
      <p className="sz-eyebrow flex items-center gap-2 text-accent">
        <span className="relative flex h-2 w-2">
          <PulseRing className="rounded-full bg-accent" />
          <span className="relative h-2 w-2 rounded-full bg-accent" />
        </span>
        {started ? "Continue" : "Up next"}
      </p>
      <p className="mt-1.5 line-clamp-2 text-[13px] font-bold leading-snug text-white">
        Unit {unit.number} · {unit.title}
      </p>
      {unit.progress != null ? (
        <div className="mt-2 flex items-center gap-2">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full origin-left rounded-full bg-accent"
              style={{ transform: `scaleX(${Math.min(100, Math.max(0, unit.progress)) / 100})` }}
            />
          </div>
          <span className="text-[10px] font-bold text-white/70">
            {unit.progress}%
          </span>
        </div>
      ) : null}
      <span className="mt-2.5 flex h-8 items-center justify-center gap-1.5 rounded-xl bg-accent text-xs font-extrabold text-ink shadow-[0_3px_0_var(--accent-deep)] transition-transform group-hover:-translate-y-0.5 group-active:translate-y-0.5">
        {started ? "Keep going" : "Start unit"}
        <ArrowRightIcon size={14} />
      </span>
    </Link>
  );
}

/** XP / streak card — Glass Night. Links to the badge shelf on the dashboard. */
function SidebarXp({
  hud,
  signedIn,
  collapsed,
  pathname,
  onNavigate,
}: {
  hud: PlayerHud | null;
  signedIn: boolean;
  collapsed: boolean;
  pathname: string;
  onNavigate?: () => void;
}) {
  if (!signedIn) {
    const href = `/signup?next=${encodeURIComponent(pathname)}`;
    if (collapsed) {
      return (
        <Link
          href={href}
          title="Sign up to earn XP"
          aria-label="Sign up to earn XP"
          className="glass-night mx-auto flex h-11 w-11 items-center justify-center rounded-2xl text-accent"
        >
          <TrophyIcon size={18} />
        </Link>
      );
    }
    return (
      <div className="glass-night rounded-2xl p-3">
        <p className="sz-eyebrow text-accent">XP · streaks · badges</p>
        <p className="mt-1.5 text-xs leading-relaxed text-night-muted">
          Make a free student account to save Skill score and earn XP.
        </p>
        <Link
          href={href}
          onClick={onNavigate}
          className="mt-2.5 flex h-8 items-center justify-center rounded-xl bg-white/12 text-xs font-bold text-night-ink ring-1 ring-night-line hover:bg-white/20"
        >
          Sign up free
        </Link>
      </div>
    );
  }

  if (!hud) {
    return (
      <div
        className={`glass-night animate-pulse rounded-2xl ${
          collapsed ? "mx-auto h-11 w-11" : "h-[7.25rem]"
        }`}
        aria-hidden
      />
    );
  }

  if (collapsed) {
    return (
      <Link
        href="/progress#badges"
        title={`Level ${hud.level} · ${hud.xp} XP`}
        aria-label={`Level ${hud.level}, ${hud.xp} XP. View badges`}
        className="glass-night mx-auto flex h-11 w-11 flex-col items-center justify-center rounded-2xl leading-none"
      >
        <span className="text-[8px] font-bold uppercase tracking-wider text-night-muted">
          Lv
        </span>
        <span className="text-sm font-extrabold text-accent">{hud.level}</span>
      </Link>
    );
  }

  const intoNext = hud.xp % 100;

  return (
    <Link
      href="/progress#badges"
      onClick={onNavigate}
      className="glass-night group block rounded-2xl p-3"
    >
      <div className="flex items-center justify-between">
        <p className="sz-eyebrow text-accent">Level {hud.level}</p>
        <p className="text-[11px] font-bold text-night-ink">{hud.xp} XP</p>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/12">
        <motion.div
          className="h-full origin-left rounded-full bg-gradient-to-r from-accent to-[#ffd36b]"
          initial={false}
          animate={{ scaleX: intoNext / 100 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
      <p className="mt-1.5 text-[10px] font-medium text-night-muted">
        {100 - intoNext} XP to level {hud.level + 1}
      </p>
      <div className="mt-2.5 grid grid-cols-2 gap-1.5">
        <span className="glass-night-tile flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-bold">
          <FlameIcon size={13} className="text-accent" fill="currentColor" />
          {hud.currentStreak}d streak
        </span>
        <span className="glass-night-tile flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-bold">
          <TrophyIcon size={13} className="text-accent" />
          {hud.badges.length} badge{hud.badges.length === 1 ? "" : "s"}
        </span>
      </div>
    </Link>
  );
}
