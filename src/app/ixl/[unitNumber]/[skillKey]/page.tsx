import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import {
  getIxlUnitByNumber,
  getIxlSkillSmartScore,
  getSkillPracticeCount,
  getUnitContentSnippet,
  parseIxlSkillKey,
} from "@/lib/ixl";
import { SMART_SCORE_TARGET, smartScoreLabel } from "@/lib/smartScore";

export const dynamic = "force-dynamic";

export default async function IxlSkillLearnPage({
  params,
}: {
  params: Promise<{ unitNumber: string; skillKey: string }>;
}) {
  const { unitNumber, skillKey } = await params;
  const unitNo = Number(unitNumber);
  if (!Number.isFinite(unitNo)) notFound();

  const unit = await getIxlUnitByNumber(unitNo);
  if (!unit) notFound();

  const skill = parseIxlSkillKey(skillKey);
  if (!skill) notFound();

  const session = await auth.api.getSession({ headers: await headers() });
  const userId = session?.user?.id as string | undefined;

  const hasPractice = (await getSkillPracticeCount({ unitId: unit.id, skill })) > 0;

  const snippet = await getUnitContentSnippet(unit.id);

  const progress = userId
    ? await getIxlSkillSmartScore({
        userId,
        unitId: unit.id,
        skill,
      })
    : null;

  const level = progress?.level ?? 1;
  const scoreText = progress ? `${progress.smartScore}/100` : "—";
  const statusText = progress ? smartScoreLabel(progress.smartScore) : null;

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href={`/ixl/${unit.number}`}
        className="text-sm font-semibold text-brand hover:underline"
      >
        ← Back to Unit {unit.number}
      </Link>

      <h1
        className="mt-4 text-4xl font-semibold text-ink sm:text-5xl"
        style={{ fontFamily: "var(--font-fraunces), serif" }}
      >
        {skill.title}
      </h1>
      <p className="mt-2 text-muted">{skill.subtitle}</p>

      <div className="mt-6 rounded-3xl border border-line bg-card p-5 shadow-[var(--shadow)] backdrop-blur-md">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          Your level
        </p>
        <p className="mt-1 text-2xl font-bold text-ink">Level {level}</p>
        <p className="mt-1 text-sm text-muted">
          SmartScore {scoreText} · goal {SMART_SCORE_TARGET}
        </p>
        {statusText ? (
          <p className="mt-1 text-sm font-medium text-ink">{statusText}</p>
        ) : null}
        {!userId ? (
          <p className="mt-2 text-sm font-medium text-ink">
            Log in to save SmartScore across sessions.
          </p>
        ) : null}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <section className="rounded-3xl border border-line bg-card p-5">
          <h2 className="text-lg font-bold text-ink">{skill.teachHeading}</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink/90">
            {skill.teachBullets.map((b) => (
              <li key={b} className="flex gap-2">
                <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-brand" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-line bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            From the unit text
          </p>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-ink/90">
            {snippet || "No content snippet available yet for this unit."}
          </p>
        </section>
      </div>

      <div className="mt-8">
        {hasPractice ? (
          <Link
            href={`/ixl/${unit.number}/${skill.key}/practice`}
            className="inline-flex w-full items-center justify-center rounded-3xl bg-brand px-6 py-4 text-sm font-semibold text-white shadow-[var(--shadow)]"
          >
            Start Practice →
          </Link>
        ) : (
          <p className="rounded-3xl border border-line bg-card p-5 text-sm leading-relaxed text-muted">
            Practice for this skill will appear once question items are added
            for this unit.
          </p>
        )}
      </div>
    </main>
  );
}

