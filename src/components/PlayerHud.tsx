"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import type { PlayerHud as HudData } from "@/lib/player";

export const PLAYER_HUD_REFRESH = "studyzone:hud-refresh";

export function refreshPlayerHud() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(PLAYER_HUD_REFRESH));
  }
}

export function PlayerHudBar({
  hud,
  compact = false,
}: {
  hud: HudData | null;
  compact?: boolean;
}) {
  if (!hud) return null;

  const intoNext = hud.xp % 100;
  const toNext = 100 - intoNext;

  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${
        compact ? "justify-end" : ""
      }`}
    >
      <div className="min-w-[7.5rem] rounded-xl bg-brand-soft px-2.5 py-1.5">
        <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-brand">
          <span>Lv {hud.level}</span>
          <span>{hud.xp} XP</span>
        </div>
        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/70">
          <div
            className="h-full rounded-full bg-brand transition-[width] duration-500"
            style={{ width: `${intoNext}%` }}
          />
        </div>
        {!compact ? (
          <p className="mt-1 text-[10px] font-medium text-brand/80">
            {toNext} XP to next level
          </p>
        ) : null}
      </div>
      <span className="rounded-xl border border-line bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-muted">
        Streak {hud.currentStreak}d
      </span>
      {hud.weeklyXp > 0 ? (
        <span className="rounded-xl bg-accent-soft px-2.5 py-1 text-[11px] font-bold text-ink">
          +{hud.weeklyXp} this week
        </span>
      ) : null}
      {hud.badges[0] ? (
        <span className="rounded-xl border border-line bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-ink">
          {hud.badges[0].title}
        </span>
      ) : null}
    </div>
  );
}

export function usePlayerHud() {
  const { data: session, isPending } = useSession();
  const userId = session?.user?.id;
  const [hud, setHud] = useState<HudData | null>(null);

  const load = useCallback(() => {
    if (!userId) {
      setHud(null);
      return;
    }
    fetch("/api/player/hud")
      .then(async (res) => {
        if (!res.ok) return null;
        const data = await res.json();
        return data.hud as HudData;
      })
      .then((h) => setHud(h))
      .catch(() => setHud(null));
  }, [userId]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!userId) return;
    const onRefresh = () => load();
    window.addEventListener(PLAYER_HUD_REFRESH, onRefresh);
    return () => window.removeEventListener(PLAYER_HUD_REFRESH, onRefresh);
  }, [userId, load]);

  return {
    hud: userId ? hud : null,
    isPending,
    loggedIn: Boolean(userId),
    refresh: load,
  };
}
