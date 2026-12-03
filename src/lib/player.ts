import { prisma } from "@/lib/db";

export const XP_CORRECT = 10;
export const XP_SKILL_TARGET = 50;
export const XP_UNIT_CLEAR = 100;

/** Badge rules `awardPlayEvent` can actually grant (see below). */
export const BADGE_RULE_KEYS = [
  "first_correct",
  "streak_3",
  "streak_7",
  "xp_100",
  "unit_clear",
] as const;

export type PlayerHud = {
  xp: number;
  level: number;
  currentStreak: number;
  longestStreak: number;
  weeklyXp: number;
  badges: { slug: string; title: string }[];
};

function utcDateKey(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

function isoWeekKey(d = new Date()) {
  const date = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

export function levelFromXp(xp: number) {
  return Math.max(1, Math.floor(xp / 100) + 1);
}

const EMPTY_STATS = {
  id: "offline",
  userId: "",
  xp: 0,
  level: 1,
  currentStreak: 0,
  longestStreak: 0,
  lastPlayedDate: null as string | null,
  weeklyXp: 0,
  weeklyXpWeek: null as string | null,
  updatedAt: new Date(0),
  createdAt: new Date(0),
};

export async function getOrCreatePlayerStats(userId: string) {
  try {
    const existing = await prisma.playerStats.findUnique({ where: { userId } });
    if (existing) return existing;
    return await prisma.playerStats.create({
      data: { userId, xp: 0, level: 1 },
    });
  } catch (e) {
    console.error("[player] getOrCreatePlayerStats failed", e);
    return { ...EMPTY_STATS, userId };
  }
}

export async function getPlayerHud(userId: string): Promise<PlayerHud> {
  try {
    const stats = await getOrCreatePlayerStats(userId);
    const week = isoWeekKey();
    const weeklyXp = stats.weeklyXpWeek === week ? stats.weeklyXp : 0;

    let badges: { slug: string; title: string }[] = [];
    try {
      const rows = await prisma.userBadge.findMany({
        where: { userId },
        orderBy: { earnedAt: "desc" },
        take: 8,
        select: { badge: { select: { slug: true, title: true } } },
      });
      badges = rows.map((b) => b.badge);
    } catch {
      badges = [];
    }

    return {
      xp: stats.xp,
      level: stats.level,
      currentStreak: stats.currentStreak,
      longestStreak: stats.longestStreak,
      weeklyXp,
      badges,
    };
  } catch (e) {
    console.error("[player] getPlayerHud failed", e);
    return {
      xp: 0,
      level: 1,
      currentStreak: 0,
      longestStreak: 0,
      weeklyXp: 0,
      badges: [],
    };
  }
}

async function grantBadge(userId: string, ruleKey: string) {
  const badge = await prisma.badge.findFirst({ where: { ruleKey } });
  if (!badge) return null;

  try {
    await prisma.userBadge.create({
      data: { userId, badgeId: badge.id },
    });
    return { slug: badge.slug, title: badge.title };
  } catch {
    return null; // already owned
  }
}

export async function awardPlayEvent(args: {
  userId: string;
  correct: boolean;
  hitSkillTargetNow: boolean;
  unitId: string;
  bookId: string;
  unitClearedNow: boolean;
}) {
  const stats = await getOrCreatePlayerStats(args.userId);
  if (stats.id === "offline") {
    return {
      xpGain: 0,
      xp: 0,
      level: 1,
      currentStreak: 0,
      longestStreak: 0,
      weeklyXp: 0,
      newBadges: [] as { slug: string; title: string }[],
    };
  }
  const today = utcDateKey();
  const week = isoWeekKey();

  let currentStreak = stats.currentStreak;
  let longestStreak = stats.longestStreak;
  if (args.correct) {
    if (stats.lastPlayedDate === today) {
      // same day — keep streak
    } else {
      const yesterday = utcDateKey(new Date(Date.now() - 86400000));
      currentStreak = stats.lastPlayedDate === yesterday ? currentStreak + 1 : 1;
      longestStreak = Math.max(longestStreak, currentStreak);
    }
  }

  let xpGain = 0;
  if (args.correct) xpGain += XP_CORRECT;
  if (args.hitSkillTargetNow) xpGain += XP_SKILL_TARGET;
  if (args.unitClearedNow) xpGain += XP_UNIT_CLEAR;

  const weeklyXp =
    stats.weeklyXpWeek === week ? stats.weeklyXp + xpGain : xpGain;
  const xp = stats.xp + xpGain;
  const level = levelFromXp(xp);

  await prisma.playerStats.update({
    where: { userId: args.userId },
    data: {
      xp,
      level,
      currentStreak,
      longestStreak,
      lastPlayedDate: args.correct ? today : stats.lastPlayedDate,
      weeklyXp,
      weeklyXpWeek: week,
    },
  });

  const newBadges: { slug: string; title: string }[] = [];

  if (args.correct) {
    const first = await grantBadge(args.userId, "first_correct");
    if (first) newBadges.push(first);
  }
  if (currentStreak >= 3) {
    const b = await grantBadge(args.userId, "streak_3");
    if (b) newBadges.push(b);
  }
  if (currentStreak >= 7) {
    const b = await grantBadge(args.userId, "streak_7");
    if (b) newBadges.push(b);
  }
  if (xp >= 100) {
    const b = await grantBadge(args.userId, "xp_100");
    if (b) newBadges.push(b);
  }
  if (args.unitClearedNow) {
    const b = await grantBadge(args.userId, "unit_clear");
    if (b) newBadges.push(b);

    await prisma.unitClear.upsert({
      where: {
        userId_unitId: { userId: args.userId, unitId: args.unitId },
      },
      create: {
        userId: args.userId,
        unitId: args.unitId,
        bookId: args.bookId,
        stars: 1,
      },
      update: {},
    });
  }

  return {
    xpGain,
    xp,
    level,
    currentStreak,
    longestStreak,
    weeklyXp,
    newBadges,
  };
}

export async function maybeClearUnit(args: {
  userId: string;
  unitId: string;
  skillKeysWithPractice: string[];
}) {
  if (args.skillKeysWithPractice.length === 0) return false;

  const rows = await prisma.skillProgress.findMany({
    where: {
      userId: args.userId,
      unitId: args.unitId,
      skillKey: { in: args.skillKeysWithPractice },
    },
    select: { skillKey: true, smartScore: true, bestScore: true },
  });

  const byKey = new Map(rows.map((r) => [r.skillKey, r]));
  const allHit = args.skillKeysWithPractice.every((key) => {
    const r = byKey.get(key);
    const score = Math.max(r?.smartScore ?? 0, r?.bestScore ?? 0);
    return score >= 80;
  });

  if (!allHit) return false;

  const existing = await prisma.unitClear.findUnique({
    where: { userId_unitId: { userId: args.userId, unitId: args.unitId } },
  });
  return !existing; // true = clearing now for first time
}
