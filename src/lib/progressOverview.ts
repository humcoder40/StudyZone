import { getExerciseDef, getUnitExerciseDefs } from "@/lib/bookExercises";
import { prisma } from "@/lib/db";
import { getPathOverview, type PathOverview } from "@/lib/pathOverview";
import { getPathUnitsForBook } from "@/lib/path";
import { SMART_SCORE_TARGET } from "@/lib/smartScore";

export type ProgressSkillRow = {
  unitNumber: number;
  unitTitle: string;
  skillKey: string;
  title: string;
  bookLabel: string;
  smartScore: number;
  answeredCount: number;
  hitTarget: boolean;
  href: string;
  practiceHref: string;
};

export type ProgressHubData = {
  overview: PathOverview;
  /** Mean Skill score across skills with at least one attempt; else unit avg. */
  avgSmartScore: number;
  weakSkills: ProgressSkillRow[];
  /** Recently proficient skills (for a calm “keep warm” row). */
  strongSkills: ProgressSkillRow[];
  attemptedSkillCount: number;
  liveSkillCount: number;
};

/**
 * Dashboard dig page: unit Skill scores + weakest live book exercises.
 * Soft-fails to null when the book isn’t seeded.
 */
export async function getProgressHubData(
  userId: string | undefined,
): Promise<ProgressHubData | null> {
  try {
    return await loadProgressHubData(userId);
  } catch (e) {
    console.error("[progress] getProgressHubData failed", e);
    return null;
  }
}

async function loadProgressHubData(
  userId: string | undefined,
): Promise<ProgressHubData | null> {
  const overview = await getPathOverview(userId);
  if (!overview) return null;

  const data = await getPathUnitsForBook();
  if (!data) return null;

  const unitIds = data.units.map((u) => u.id);

  const [liveGroups, progressRows] = await Promise.all([
    prisma.question.groupBy({
      by: ["unitId", "type", "subtype"],
      where: { unitId: { in: unitIds }, practiceEnabled: true },
      _count: { _all: true },
    }),
    userId
      ? prisma.skillProgress.findMany({
          where: { userId, unitId: { in: unitIds } },
          select: {
            unitId: true,
            skillKey: true,
            smartScore: true,
            bestScore: true,
            answeredCount: true,
            lastPlayedAt: true,
          },
        })
      : [],
  ]);

  const live = new Set(
    liveGroups
      .filter((g) => g._count._all > 0)
      .map((g) => `${g.unitId}|${g.type}|${g.subtype ?? ""}`),
  );

  const progressMap = new Map(
    progressRows.map((r) => [`${r.unitId}|${r.skillKey}`, r]),
  );

  const rows: ProgressSkillRow[] = [];

  for (const u of data.units) {
    const defs = getUnitExerciseDefs(u.number).filter((def) =>
      live.has(
        `${u.id}|${def.kind === "mcq" ? "mcq" : "short_answer"}|${def.subtype}`,
      ),
    );

    for (const def of defs) {
      const prog = progressMap.get(`${u.id}|${def.key}`);
      const smartScore = Math.max(prog?.smartScore ?? 0, prog?.bestScore ?? 0);
      const answeredCount = prog?.answeredCount ?? 0;
      const hitTarget = smartScore >= SMART_SCORE_TARGET;
      const catalog = getExerciseDef(def.key);

      rows.push({
        unitNumber: u.number,
        unitTitle: u.title,
        skillKey: def.key,
        title: catalog?.title ?? def.title,
        bookLabel: catalog?.bookLabel ?? def.bookLabel,
        smartScore,
        answeredCount,
        hitTarget,
        href: `/path/${u.number}/${def.key}`,
        practiceHref: `/path/${u.number}/${def.key}/practice`,
      });
    }
  }

  const attempted = rows.filter((r) => r.answeredCount > 0 || r.smartScore > 0);
  const avgSmartScore =
    attempted.length > 0
      ? Math.round(
          attempted.reduce((s, r) => s + r.smartScore, 0) / attempted.length,
        )
      : overview.averageProgress;

  const weakSkills = attempted
    .filter((r) => !r.hitTarget)
    .sort((a, b) => a.smartScore - b.smartScore || b.answeredCount - a.answeredCount)
    .slice(0, 5);

  // If nothing attempted yet, surface the first live skills on the continue unit.
  if (weakSkills.length === 0 && rows.length > 0) {
    const continueNum = overview.continueUnit?.number ?? data.units[0]?.number ?? 1;
    const starters = rows
      .filter((r) => r.unitNumber === continueNum)
      .slice(0, 3)
      .map((r) => r);
    weakSkills.push(...starters.filter((r) => !r.hitTarget).slice(0, 3));
  }

  const strongSkills = attempted
    .filter((r) => r.hitTarget)
    .sort((a, b) => b.smartScore - a.smartScore)
    .slice(0, 2);

  return {
    overview,
    avgSmartScore,
    weakSkills,
    strongSkills,
    attemptedSkillCount: attempted.length,
    liveSkillCount: rows.length,
  };
}
