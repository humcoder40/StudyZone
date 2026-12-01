import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { AuthBar } from "@/components/AuthBar";
import { auth } from "@/lib/auth";
import {
  getIxlSkillSmartScore,
  getIxlUnitByNumber,
  getSkillPracticeCount,
  ixlSkills,
} from "@/lib/ixl";

export const dynamic = "force-dynamic";

export default async function IxlUnitSkillsPage({
  params,
}: {
  params: Promise<{ unitNumber: string }>;
}) {
  const { unitNumber } = await params;
  const unitNo = Number(unitNumber);

  if (!Number.isFinite(unitNo) || unitNo <= 0) notFound();

  const unit = await getIxlUnitByNumber(unitNo);
  if (!unit) notFound();

  const session = await auth.api.getSession({ headers: await headers() });
  const userId = session?.user?.id as string | undefined;

  const counts = await Promise.all(
    ixlSkills.map((skill) =>
      getSkillPracticeCount({
        unitId: unit.id,
        skill,
      }),
    ),
  );

  const smartScores = userId
    ? await Promise.all(
        ixlSkills.map((skill) =>
          getIxlSkillSmartScore({
            userId,
            unitId: unit.id,
            skill,
          }),
        ),
      )
    : null;

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="mb-4 flex items-start justify-between gap-4">
        <Link
          href="/ixl"
          className="text-sm font-semibold text-brand hover:underline"
        >
          ← Back to path
        </Link>
        <AuthBar />
      </div>

      <h1
        className="mt-4 text-4xl font-semibold text-ink sm:text-5xl"
        style={{ fontFamily: "var(--font-fraunces), serif" }}
      >
        Unit {unit.number}
      </h1>
      <p className="mt-2 text-muted">{unit.title}</p>

      {unit.summary ? (
        <p className="mt-5 rounded-3xl border border-line bg-card p-4 text-sm leading-relaxed text-ink">
          {unit.summary}
        </p>
      ) : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {ixlSkills.map((skill, idx) => {
          const hasPractice = counts[idx] > 0;
          const progress = smartScores ? smartScores[idx] : null;
          const label = progress
            ? `SmartScore ${progress.smartScore}/100 · L${progress.level}`
            : "SmartScore 0 · start practice";

          return (
            <Link
              key={skill.key}
              href={`/ixl/${unit.number}/${skill.key}`}
              className="group rounded-3xl border border-line bg-card p-5 shadow-[var(--shadow)] backdrop-blur-md transition hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                    {skill.subtitle}
                  </p>
                  <p className="mt-1 text-xl font-semibold text-ink">
                    {skill.title}
                  </p>
                </div>
                <p className="text-right text-sm font-semibold text-brand group-hover:text-ink">
                  {hasPractice ? "Practice" : "Learn"}
                </p>
              </div>

              <div className="mt-4 rounded-2xl bg-brand-soft/60 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink/70">
                  Progress
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">{label}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}

