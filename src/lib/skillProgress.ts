import { prisma } from "@/lib/db";
import {
  SMART_SCORE_MASTER,
  SMART_SCORE_TARGET,
  applySmartScore,
  smartScoreLevel,
} from "@/lib/smartScore";
import { awardPlayEvent, maybeClearUnit } from "@/lib/player";

export async function getSkillProgressRow(args: {
  userId: string;
  unitId: string;
  skillKey: string;
}) {
  return prisma.skillProgress.findUnique({
    where: {
      userId_unitId_skillKey: {
        userId: args.userId,
        unitId: args.unitId,
        skillKey: args.skillKey,
      },
    },
  });
}

export async function getOrCreateSkillProgress(args: {
  userId: string;
  unitId: string;
  skillKey: string;
}) {
  return prisma.skillProgress.upsert({
    where: {
      userId_unitId_skillKey: {
        userId: args.userId,
        unitId: args.unitId,
        skillKey: args.skillKey,
      },
    },
    create: {
      userId: args.userId,
      unitId: args.unitId,
      skillKey: args.skillKey,
      smartScore: 0,
      answeredCount: 0,
      correctCount: 0,
      bestScore: 0,
    },
    update: {},
  });
}

export async function recordSkillAnswer(args: {
  userId: string;
  unitId: string;
  skillKey: string;
  correct: boolean;
  /** Skill keys that have practice items in this unit (for unit-clear check) */
  skillKeysWithPractice?: string[];
}) {
  const row = await getOrCreateSkillProgress(args);
  const prevScore = row.smartScore;
  const alreadyHit =
    prevScore >= SMART_SCORE_TARGET || row.bestScore >= SMART_SCORE_TARGET;
  const { next, delta } = applySmartScore(row.smartScore, args.correct);
  const bestScore = Math.max(row.bestScore, next);
  const hitSkillTargetNow = !alreadyHit && next >= SMART_SCORE_TARGET;

  const updated = await prisma.skillProgress.update({
    where: { id: row.id },
    data: {
      smartScore: next,
      answeredCount: row.answeredCount + 1,
      correctCount: row.correctCount + (args.correct ? 1 : 0),
      bestScore,
      masteredAt:
        next >= SMART_SCORE_MASTER && !row.masteredAt
          ? new Date()
          : row.masteredAt,
      lastPlayedAt: new Date(),
    },
  });

  const unit = await prisma.unit.findUnique({
    where: { id: args.unitId },
    select: { bookId: true },
  });

  const practiceKeys = args.skillKeysWithPractice ?? [args.skillKey];
  const unitClearedNow =
    Boolean(unit) &&
    (await maybeClearUnit({
      userId: args.userId,
      unitId: args.unitId,
      skillKeysWithPractice: practiceKeys,
    }));

  const xp = unit
    ? await awardPlayEvent({
        userId: args.userId,
        correct: args.correct,
        hitSkillTargetNow,
        unitId: args.unitId,
        bookId: unit.bookId,
        unitClearedNow,
      })
    : null;

  return {
    smartScore: updated.smartScore,
    delta,
    level: smartScoreLevel(updated.smartScore),
    answeredCount: updated.answeredCount,
    correctCount: updated.correctCount,
    bestScore: updated.bestScore,
    hitTarget: updated.smartScore >= SMART_SCORE_TARGET,
    mastered: updated.smartScore >= SMART_SCORE_MASTER,
    hitSkillTargetNow,
    unitClearedNow,
    xp,
  };
}

export async function readSkillSmartScore(args: {
  userId: string;
  unitId: string;
  skillKey: string;
}) {
  const row = await getSkillProgressRow(args);
  const smartScore = row?.smartScore ?? 0;
  return {
    smartScore,
    level: smartScoreLevel(smartScore),
    answeredCount: row?.answeredCount ?? 0,
    bestScore: row?.bestScore ?? 0,
    hitTarget:
      smartScore >= SMART_SCORE_TARGET || (row?.bestScore ?? 0) >= SMART_SCORE_TARGET,
  };
}
