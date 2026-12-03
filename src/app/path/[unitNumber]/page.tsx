import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { ShellContinueUnit } from "@/components/AppShell";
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
import { SMART_SCORE_TARGET } from "@/lib/smartScore";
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
        ? `Skill score ${score}/100 · L${progress.level}`
        : "Not started · Learn first";
      return { def, count, score, label };
    })
    .filter((r): r is NonNullable<typeof r> => r != null);

  const doneCount = rows.filter((r) => r.score >= SMART_SCORE_TARGET).length;
  const unitProgress =
    rows.length > 0
      ? Math.round(rows.reduce((sum, r) => sum + r.score, 0) / rows.length)
      : 0;

  return (
    <div className="mx-auto w-full max-w-6xl">
      <ShellContinueUnit
        unit={{ number: unit.number, title: unit.title, progress: unitProgress }}
      />

      <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <p className="sz-eyebrow text-brand">Unit {unit.number}</p>
          <h1 className="mt-1 max-w-3xl text-balance font-display text-2xl font-semibold leading-tight text-ink sm:text-3xl">
            {unit.title}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-line bg-paper px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-ink">
            {rows.length} exercises
          </span>
          <span className="rounded-full border border-accent/50 bg-accent-soft px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-ink">
            {doneCount}/{rows.length} at {SMART_SCORE_TARGET}+
          </span>
          <span className="rounded-full bg-brand px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-white">
            {unitProgress}% unit progress
          </span>
          <Link
            href="#exercises"
            className="rounded-full border border-brand/40 bg-brand-soft px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-brand hover:bg-brand hover:text-white xl:hidden"
          >
            Jump to exercises ↓
          </Link>
        </div>
      </header>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-12 xl:items-start">
        {/* Learn the chapter */}
        <div className="grid min-w-0 grid-cols-1 gap-4 xl:col-span-7">
          <UnitScene unitNumber={unit.number} title={unit.title} />
          {chapterSummary ? <UnitSummaryCard summary={chapterSummary} /> : null}
          <UnitConceptMap
            unitNumber={unit.number}
            pack={teachPack}
            availableKeys={rows.map((r) => r.def.key)}
          />
        </div>

        {/* Do the exercises */}
        <div className="min-w-0 xl:col-span-5">
          <UnitExerciseBoard unitNumber={unit.number} rows={rows} />
        </div>
      </div>
    </div>
  );
}
