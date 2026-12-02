import Link from "next/link";
import { headers } from "next/headers";
import { AuthBar } from "@/components/AuthBar";
import { UnitPath } from "@/components/UnitPath";
import { auth } from "@/lib/auth";
import {
  getPathUnitsForBook,
  getPracticeSkillKeysForUnit,
} from "@/lib/path";
import { prisma } from "@/lib/db";
import { SMART_SCORE_TARGET } from "@/lib/smartScore";

export const dynamic = "force-dynamic";

export default async function PathHomePage() {
  const data = await getPathUnitsForBook();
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
        select: {
          unitId: true,
          skillKey: true,
          smartScore: true,
          bestScore: true,
        },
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
        <Link
          href="/"
          className="text-sm font-semibold text-brand hover:underline"
        >
          ← StudyZone
        </Link>
        <AuthBar
          initialUser={
            session?.user
              ? { name: session.user.name, email: session.user.email }
              : null
          }
        />
      </div>

      <div className="overflow-hidden rounded-[1.75rem] border border-line bg-gradient-to-br from-brand to-[#0a4d38] p-6 text-white shadow-[var(--shadow)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
          StudyZone path
        </p>
        <h1
          className="mt-2 text-3xl font-semibold sm:text-4xl"
          style={{ fontFamily: "var(--font-fraunces), serif" }}
        >
          Your English path
        </h1>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
          Open a unit, learn the key ideas, then practise until your SmartScore
          reaches {SMART_SCORE_TARGET}. Every question comes from your textbook.
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-wide">
          <span className="rounded-full bg-white/15 px-3 py-1">
            {data.units.length} units
          </span>
          <span className="rounded-full bg-accent/90 px-3 py-1 text-ink">
            Book exercises
          </span>
        </div>
      </div>

      <div className="mt-10">
        <UnitPath units={pathUnits} bookTitle={data.book.title} />
      </div>
    </main>
  );
}
