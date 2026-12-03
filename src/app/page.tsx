import { headers } from "next/headers";
import { ShellContinueUnit } from "@/components/AppShell";
import { Dashboard, type DashboardBadge } from "@/components/DashboardBits";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getPathOverview } from "@/lib/pathOverview";
import {
  BADGE_RULE_KEYS,
  XP_CORRECT,
  XP_SKILL_TARGET,
  XP_UNIT_CLEAR,
  getPlayerHud,
} from "@/lib/player";

export const dynamic = "force-dynamic";

/**
 * The dashboard should still render (brand hero + CTA into /path) when a
 * data source is down, so each section loads independently.
 */
async function load<T>(label: string, fn: () => Promise<T>, fallback: T) {
  try {
    return await fn();
  } catch (e) {
    console.error(`[dashboard] ${label} failed`, e);
    return fallback;
  }
}

export default async function HomePage() {
  const session = await load(
    "session",
    async () => auth.api.getSession({ headers: await headers() }),
    null,
  );
  const user = session?.user ?? null;
  const userId = user?.id as string | undefined;

  const [overview, hud, badgeRows] = await Promise.all([
    load("path overview", () => getPathOverview(userId), null),
    load("player hud", async () => (userId ? getPlayerHud(userId) : null), null),
    load(
      "badges",
      () =>
        prisma.badge.findMany({
          // Only badges the game can award — no locked tiles that never open.
          where: { ruleKey: { in: [...BADGE_RULE_KEYS] } },
          orderBy: { sortOrder: "asc" },
          select: { slug: true, title: true, description: true, ruleKey: true },
        }),
      [],
    ),
  ]);

  // One tile per rule. If the table holds two badges for a rule, show the one
  // this student owns, otherwise the first.
  const owned = new Set((hud?.badges ?? []).map((b) => b.slug));
  const byRule = new Map<string, DashboardBadge>();
  for (const b of badgeRows) {
    const tile = { slug: b.slug, title: b.title, description: b.description };
    if (!byRule.has(b.ruleKey) || owned.has(b.slug)) byRule.set(b.ruleKey, tile);
  }
  const badges = BADGE_RULE_KEYS.flatMap((key) => {
    const tile = byRule.get(key);
    return tile ? [tile] : [];
  });

  const continueUnit = overview?.continueUnit ?? null;

  return (
    <>
      {overview ? (
        <ShellContinueUnit
          unit={
            continueUnit
              ? {
                  number: continueUnit.number,
                  title: continueUnit.title,
                  progress: continueUnit.progress,
                }
              : null
          }
        />
      ) : null}
      <Dashboard
        userName={
          user ? user.name || user.email?.split("@")[0] || "student" : null
        }
        overview={overview}
        hud={hud}
        badges={badges}
        xpRules={{
          correct: XP_CORRECT,
          skill: XP_SKILL_TARGET,
          unit: XP_UNIT_CLEAR,
        }}
      />
    </>
  );
}
