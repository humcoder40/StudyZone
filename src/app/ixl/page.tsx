import Link from "next/link";
import { headers } from "next/headers";
import { AuthBar } from "@/components/AuthBar";
import { UnitPath } from "@/components/UnitPath";
import { auth } from "@/lib/auth";
import {
  getIxlUnitsForBook,
  getPracticeSkillKeysForUnit,
  ixlSkills,
} from "@/lib/ixl";
import { prisma } from "@/lib/db";
import { SMART_SCORE_TARGET } from "@/lib/smartScore";

export const dynamic = "force-dynamic";

export default async function IxlBookHomePage() {
  const data = await getIxlUnitsForBook();
  if (!data) {
    return (
      <main className="mx-auto w-full max-w-3xl px-5 py-12">
        <h1 className="text-2xl font-semibold text-ink">Book not found</h1>
        <p className="mt-3 text-muted">
          Please seed the English book content first.
        </p>
      </main>
    );
  }

  const session = await auth.api.getSession({ headers: await headers() });
  const userId = session?.user?.id as string | undefined;

  const clears = userId
    ? await prisma.unitClear.findMany({
        where: { userId, bookId: data.book.id },
        select: { unitId: true, stars: true },
      })
    : [];
  const clearMap = new Map(clears.map((c) => [c.unitId, c.stars]));

  const progressRows = userId
    ? await prisma.skillProgress.findMany({
        where: { userId, unitId: { in: data.units.map((u) => u.id) } },
        select: { unitId: true, skillKey: true, smartScore: true, bestScore: true },
      })
    : [];

  const pathUnits = await Promise.all(
    data.units.map(async (u) => {
      const practiceKeys = await getPracticeSkillKeysForUnit(u.id);
      const relevant = progressRows.filter(
        (r) => r.unitId === u.id && practiceKeys.includes(r.skillKey),
      );
      const scores = practiceKeys.map((key) => {
        const row = relevant.find((r) => r.skillKey === key);
        return Math.max(row?.smartScore ?? 0, row?.bestScore ?? 0);
      });
      const avg =
        scores.length > 0
          ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
          : 0;
      const cleared = clearMap.has(u.id);
      // Also treat as cleared if all practice skills hit target
      const allHit =
        practiceKeys.length > 0 &&
        scores.every((s) => s >= SMART_SCORE_TARGET);

      return {
        id: u.id,
        number: u.number,
        title: u.title,
        cleared: cleared || allHit,
        stars: clearMap.get(u.id) ?? (allHit ? 1 : 0),
        progress: avg,
      };
    }),
  );

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="mb-6 flex items-start justify-between gap-4">
        <Link href="/" className="text-sm font-semibold text-brand hover:underline">
          ← StudyZone
        </Link>
        <AuthBar />
      </div>

      <h1
        className="text-4xl font-semibold text-ink sm:text-5xl"
        style={{ fontFamily: "var(--font-fraunces), serif" }}
      >
        Your English path
      </h1>
      <p className="mt-3 max-w-xl text-muted">
        Climb unit by unit. Learn, practice to SmartScore {SMART_SCORE_TARGET},
        earn XP and clear the path.
      </p>

      <div className="mt-10">
        <UnitPath units={pathUnits} bookTitle={data.book.title} />
      </div>

      <p className="mt-6 text-center text-xs text-muted">
        {ixlSkills.length} skill types · {data.units.length} units
      </p>
    </main>
  );
}
