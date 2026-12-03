"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useSession } from "@/lib/auth-client";
import type { PlayerHud as HudData } from "@/lib/player";
import { BoltIcon, FlameIcon } from "@/components/Icons";

export const PLAYER_HUD_REFRESH = "studyzone:hud-refresh";

export function refreshPlayerHud() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(PLAYER_HUD_REFRESH));
  }
}

/**
 * XP / level / streak chips.
 * `compact` is the top-bar variant; the full variant adds "XP to next level".
 */
export function PlayerHudBar({
  hud,
  compact = false,
}: {
  hud: HudData | null;
  compact?: boolean;
}) {
  const reduce = useReducedMotion();
  if (!hud) return null;

  const intoNext = hud.xp % 100;
  const toNext = 100 - intoNext;
  const streakOn = hud.currentStreak > 0;

  return (
    <div
      className={`flex items-center gap-1.5 ${compact ? "justify-end" : "flex-wrap"}`}
      aria-label={`Level ${hud.level}, ${hud.xp} XP, ${hud.currentStreak} day streak`}
    >
      <div className="flex items-center gap-2 rounded-xl border border-brand/20 bg-brand-soft px-2 py-1">
        <span className="flex h-6 min-w-6 items-center justify-center rounded-lg bg-brand px-1 text-[11px] font-extrabold text-white">
          {hud.level}
        </span>
        <div className="min-w-[4.5rem] sm:min-w-[6rem]">
          <div className="flex items-center justify-between gap-2 text-[10px] font-bold leading-none text-brand">
            <span className="hidden sm:inline">Level</span>
            {/* key on xp so each gain re-pops the number */}
            <motion.span
              key={hud.xp}
              initial={reduce ? false : { scale: 1.35, y: -2 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 14 }}
              className="ml-auto inline-flex origin-right items-center gap-0.5"
            >
              <BoltIcon size={10} className="text-accent-deep" fill="currentColor" />
              {hud.xp} XP
            </motion.span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/80">
            <motion.div
              className="h-full origin-left rounded-full bg-brand"
              initial={false}
              animate={{ scaleX: intoNext / 100 }}
              transition={{ duration: reduce ? 0 : 0.5, ease: "easeOut" }}
              style={{ width: "100%" }}
            />
          </div>
          {!compact ? (
            <p className="mt-1 text-[10px] font-medium text-brand/80">
              {toNext} XP to next level
            </p>
          ) : null}
        </div>
      </div>

      <span
        className={`inline-flex items-center gap-1 rounded-xl border px-2 py-1.5 text-[11px] font-bold ${
          streakOn
            ? "border-accent/50 bg-accent-soft text-ink"
            : "border-line bg-paper text-muted"
        }`}
        title="Day streak"
      >
        <FlameIcon
          size={13}
          className={streakOn ? "text-accent-deep" : "text-muted"}
          fill={streakOn ? "currentColor" : "none"}
        />
        {hud.currentStreak}
        <span className="hidden font-semibold sm:inline">
          {hud.currentStreak === 1 ? "day" : "days"}
        </span>
      </span>

      {hud.weeklyXp > 0 ? (
        <span
          className={`rounded-xl border border-line bg-paper px-2 py-1.5 text-[11px] font-bold text-ink ${
            compact ? "hidden xl:inline-flex" : "inline-flex"
          }`}
        >
          +{hud.weeklyXp} this week
        </span>
      ) : null}

      {!compact && hud.badges[0] ? (
        <span className="rounded-xl border border-line bg-paper px-2 py-1.5 text-[11px] font-semibold text-ink">
          {hud.badges[0].title}
        </span>
      ) : null}
    </div>
  );
}

export function usePlayerHud() {
  const { data: session, isPending } = useSession();
  const userId = session?.user?.id;
  // Keyed by user so a stale HUD never shows after switching accounts.
  const [state, setState] = useState<{ userId: string; hud: HudData } | null>(
    null,
  );
  const [tick, setTick] = useState(0);

  const refresh = useCallback(() => setTick((n) => n + 1), []);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    fetch("/api/player/hud")
      .then(async (res) => {
        if (!res.ok) return null;
        const data = await res.json();
        return (data.hud ?? null) as HudData | null;
      })
      .then((hud) => {
        if (cancelled) return;
        setState(hud ? { userId, hud } : null);
      })
      .catch(() => {
        if (!cancelled) setState(null);
      });
    return () => {
      cancelled = true;
    };
  }, [userId, tick]);

  useEffect(() => {
    if (!userId) return;
    window.addEventListener(PLAYER_HUD_REFRESH, refresh);
    return () => window.removeEventListener(PLAYER_HUD_REFRESH, refresh);
  }, [userId, refresh]);

  return {
    hud: userId && state?.userId === userId ? state.hud : null,
    isPending,
    loggedIn: Boolean(userId),
    refresh,
  };
}
