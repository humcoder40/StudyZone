/**
 * Seed StudyZone motivation badges (ruleKey must match grantBadge in player.ts).
 * Run: npx tsx prisma/seed-badges.ts
 */
import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const BADGES = [
  {
    slug: "first-correct",
    title: "First spark",
    description: "Got your first practice answer right.",
    ruleKey: "first_correct",
    iconHint: "spark",
    sortOrder: 1,
  },
  {
    slug: "streak-3",
    title: "3-day streak",
    description: "Practised on three days in a row.",
    ruleKey: "streak_3",
    iconHint: "flame",
    sortOrder: 2,
  },
  {
    slug: "streak-7",
    title: "Week warrior",
    description: "Kept a seven-day practice streak.",
    ruleKey: "streak_7",
    iconHint: "flame",
    sortOrder: 3,
  },
  {
    slug: "xp-100",
    title: "100 XP",
    description: "Earned your first 100 XP.",
    ruleKey: "xp_100",
    iconHint: "star",
    sortOrder: 4,
  },
  {
    slug: "unit-clear",
    title: "Unit cleared",
    description: "Hit Skill score 80 on every exercise in a unit.",
    ruleKey: "unit_clear",
    iconHint: "trophy",
    sortOrder: 5,
  },
] as const;

async function main() {
  for (const b of BADGES) {
    await prisma.badge.upsert({
      where: { slug: b.slug },
      create: { ...b },
      update: {
        title: b.title,
        description: b.description,
        ruleKey: b.ruleKey,
        iconHint: b.iconHint,
        sortOrder: b.sortOrder,
      },
    });
    console.log(`badge: ${b.slug}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
