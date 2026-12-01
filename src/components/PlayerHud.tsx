"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import type { PlayerHud as HudData } from "@/lib/player";

export function PlayerHudBar({
  hud,
  compact = false,
}: {
  hud: HudData | null;
  compact?: boolean;
}) {
  if (!hud) return null;

  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${
        compact ? "justify-end" : ""
      }`}
    >
      <span className="rounded-xl bg-brand-soft px-2.5 py-1 text-[11px] font-bold text-brand">
        Lv {hud.level}
      </span>
      <span className="rounded-xl bg-accent-soft px-2.5 py-1 text-[11px] font-bold text-ink">
        {hud.xp} XP
      </span>
      <span className="rounded-xl border border-line bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-muted">
        Streak {hud.currentStreak}d
      </span>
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

  useEffect(() => {
    if (!userId) return;

    let cancelled = false;
    fetch("/api/player/hud")
      .then(async (res) => {
        if (!res.ok) return null;
        const data = await res.json();
        return data.hud as HudData;
      })
      .then((h) => {
        if (!cancelled) setHud(h);
      })
      .catch(() => {
        if (!cancelled) setHud(null);
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  return {
    hud: userId ? hud : null,
    isPending,
    loggedIn: Boolean(userId),
  };
}
