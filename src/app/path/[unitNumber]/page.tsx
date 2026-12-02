import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { AuthBar } from "@/components/AuthBar";
import { UnitConceptMap } from "@/components/UnitConceptMap";
import { UnitExerciseBoard } from "@/components/UnitExerciseBoard";
import { UnitScene } from "@/components/UnitScene";
import { UnitSummaryCard } from "@/components/UnitSummaryCard";
import { auth } from "@/lib/auth";
import { getUnitExerciseDefs } from "@/lib/bookExercises";
import {
  getSkillSmartScore,
  getUnitByNumber,
  getSkillPracticeCount,
} from "@/lib/path";
import { getUnitSummary } from "@/lib/unitSummaries";
import { getUnitTeachPack } from "@/lib/unitTeach";

export const dynamic = "force-dynamic";

export default async function UnitSkillsPage({
  params,
}: {
  params: Promise<{ unitNumber: string }>;
}) {
  const { unitNumber } = await params;
  const unitNo = Number(unitNumber);

  if (!Number.isFinite(unitNo) || unitNo <= 0) notFound();

  const unit = await getUnitByNumber(unitNo);
  if (!unit) notFound();

  const chapterSummary = getUnitSummary(unit.number);
  const teachPack = getUnitTeachPack(unit.number);
  const defs = getUnitExerciseDefs(unit.number);

  const session = await auth.api.getSession({ headers: await headers() });
  const userId = session?.user?.id as string | undefined;

  const counts = await Promise.all(
    defs.map((skill) => getSkillPracticeCount({ unitId: unit.id, skill })),
  );

  const smartScores = userId
    ? await Promise.all(
        defs.map((skill) =>
          getSkillSmartScore({
            userId,
            unitId: unit.id,
            skill,
          }),
        ),
      )
    : null;

  const rows = defs
    .map((def, idx) => {
      const count = counts[idx] ?? 0;
      if (count <= 0) return null;
      const progress = smartScores ? smartScores[idx] : null;
      const score = progress?.smartScore ?? 0;
      const label = progress
        ? `SmartScore ${score}/100 · L${progress.level}`
        : "Not started · Learn first";
      return { def, count, score, label };
    })
    .filter((r): r is NonNullable<typeof r> => r != null);

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="mb-4 flex items-start justify-between gap-4">
        <Link
          href="/path"
          className="text-sm font-semibold text-brand hover:underline"
        >
          ← Back to path
        </Link>
        <AuthBar
          initialUser={
            session?.user
              ? { name: session.user.name, email: session.user.email }
              : null
          }
        />
      </div>

      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
        Unit {unit.number}
      </p>
      <h1
        className="mt-2 text-3xl font-semibold text-ink sm:text-4xl"
        style={{ fontFamily: "var(--font-fraunces), serif" }}
      >
        {unit.title}
      </h1>

      <UnitScene unitNumber={unit.number} title={unit.title} />

      {chapterSummary ? <UnitSummaryCard summary={chapterSummary} /> : null}

      <UnitConceptMap
        unitNumber={unit.number}
        pack={teachPack}
        availableKeys={rows.map((r) => r.def.key)}
      />

      <UnitExerciseBoard unitNumber={unit.number} rows={rows} />
    </main>
  );
}
