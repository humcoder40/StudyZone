import type { PathUnit } from "@/components/UnitPath";
import { prisma } from "@/lib/db";
import { getPathUnitsForBook, getUnitExerciseDefs } from "@/lib/path";
import { SMART_SCORE_TARGET } from "@/lib/smartScore";

export type PathOverview = {
  bookTitle: string;
  units: PathUnit[];
  /** Unit the student should open next; null when every unit is cleared. */
  continueUnit: PathUnit | null;
  clearedCount: number;
  /** Mean of per-unit progress, 0–100. */
  averageProgress: number;
  /** Book exercises with at least one practice item, across all units. */
  exerciseCount: number;
};

/**
 * Units of the practice book with this student's progress.
 * Shared by the dashboard (`/`) and the path (`/path`).
 * Returns null when the book has not been seeded.
 */
export async function getPathOverview(
  userId: string | undefined,
): Promise<PathOverview | null> {
  const data = await getPathUnitsForBook();
  if (!data) return null;

  const unitIds = data.units.map((u) => u.id);

  const [liveGroups, clears, progressRows] = await Promise.all([
    // One grouped query instead of a count per (unit × exercise).
    prisma.question.groupBy({
      by: ["unitId", "type", "subtype"],
      where: { unitId: { in: unitIds }, practiceEnabled: true },
      _count: { _all: true },
    }),
    userId
      ? prisma.unitClear.findMany({
          where: { userId, bookId: data.book.id },
          select: { unitId: true, stars: true },
        })
      : [],
    userId
      ? prisma.skillProgress.findMany({
          where: { userId, unitId: { in: unitIds } },
          select: {
            unitId: true,
            skillKey: true,
            smartScore: true,
            bestScore: true,
          },
        })
      : [],
  ]);

  const live = new Set(
    liveGroups
      .filter((g) => g._count._all > 0)
      .map((g) => `${g.unitId}|${g.type}|${g.subtype ?? ""}`),
  );
  const clearMap = new Map(clears.map((c) => [c.unitId, c.stars]));

  let exerciseCount = 0;

  const units: PathUnit[] = data.units.map((u) => {
    // Exercises that have items for this unit (catalog ∩ DB).
    const practiceKeys = getUnitExerciseDefs(u.number)
      .filter((def) =>
        live.has(
          `${u.id}|${def.kind === "mcq" ? "mcq" : "short_answer"}|${def.subtype}`,
        ),
      )
      .map((def) => def.key);
    exerciseCount += practiceKeys.length;

    const scores = practiceKeys.map((key) => {
      const row = progressRows.find(
        (r) => r.unitId === u.id && r.skillKey === key,
      );
      return Math.max(row?.smartScore ?? 0, row?.bestScore ?? 0);
    });
    const avg =
      scores.length > 0
        ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
        : 0;
    const allHit =
      practiceKeys.length > 0 && scores.every((s) => s >= SMART_SCORE_TARGET);

    return {
      id: u.id,
      number: u.number,
      title: u.title,
      cleared: clearMap.has(u.id) || allHit,
      stars: clearMap.get(u.id) ?? (allHit ? 1 : 0),
      progress: avg,
    };
  });

  const continueUnit =
    units.find((u) => !u.cleared && u.progress > 0) ??
    units.find((u) => !u.cleared) ??
    null;

  const averageProgress =
    units.length > 0
      ? Math.round(
          units.reduce((sum, u) => sum + (u.cleared ? 100 : u.progress), 0) /
            units.length,
        )
      : 0;

  return {
    bookTitle: data.book.title,
    units,
    continueUnit,
    clearedCount: units.filter((u) => u.cleared).length,
    averageProgress,
    exerciseCount,
  };
}
