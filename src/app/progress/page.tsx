import { headers } from "next/headers";
import {
  ProgressHub,
} from "@/components/ProgressHub";
import type { DashboardBadge } from "@/components/DashboardBits";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import {
  BADGE_RULE_KEYS,
  getPlayerHud,
} from "@/lib/player";
import { getProgressHubData } from "@/lib/progressOverview";

export const dynamic = "force-dynamic";

async function load<T>(label: string, fn: () => Promise<T>, fallback: T) {
  try {
    return await fn();
  } catch (e) {
    console.error(`[progress] ${label} failed`, e);
    return fallback;
  }
}

export default async function ProgressPage() {
  const session = await load(
    "session",
    async () => auth.api.getSession({ headers: await headers() }),
    null,
  );
  const user = session?.user ?? null;
  const userId = user?.id as string | undefined;

  const [data, hud, badgeRows] = await Promise.all([
    load("hub", () => getProgressHubData(userId), null),
    load("hud", async () => (userId ? getPlayerHud(userId) : null), null),
    load(
      "badges",
      () =>
        prisma.badge.findMany({
          where: { ruleKey: { in: [...BADGE_RULE_KEYS] } },
          orderBy: { sortOrder: "asc" },
          select: { slug: true, title: true, description: true, ruleKey: true },
        }),
      [],
    ),
  ]);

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

  const rawName = user?.name || user?.email?.split("@")[0] || null;
  const firstName = rawName ? rawName.split(/\s+/)[0] : null;

  return (
    <ProgressHub
      data={data}
      hud={hud}
      signedIn={Boolean(user)}
      firstName={firstName}
      badges={badges}
    />
  );
}
