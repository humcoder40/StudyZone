import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import {
  getUnitByNumber,
  getSkillSmartScore,
  getSkillPracticeCount,
  parseSkillKey,
} from "@/lib/path";
import { smartScoreLabel } from "@/lib/smartScore";
import { getUnitTeachPack } from "@/lib/unitTeach";
import { getSkillLesson } from "@/lessons/registry";

export const dynamic = "force-dynamic";

function hintForSkill(
  skillKey: string,
  hints: ReturnType<typeof getUnitTeachPack>["skillHints"],
) {
  if (skillKey === "mcq-vocab" || skillKey.startsWith("mcq-vocab"))
    return hints.reading ?? null;
  if (skillKey === "mcq-spelling") return hints.glossary ?? null;
  if (
    skillKey === "mcq-grammar" ||
    skillKey === "mcq-figures" ||
    skillKey === "mcq-ough" ||
    skillKey === "mcq-hyphens"
  )
    return hints.grammar ?? null;
  if (skillKey === "short" || skillKey.startsWith("short"))
    return hints.short ?? null;
  return null;
}

export default async function SkillLearnPage({
  params,
}: {
  params: Promise<{ unitNumber: string; skillKey: string }>;
}) {
  const { unitNumber, skillKey } = await params;
  const unitNo = Number(unitNumber);
  if (!Number.isFinite(unitNo)) notFound();

  const unit = await getUnitByNumber(unitNo);
  if (!unit) notFound();

  const skill = parseSkillKey(skillKey);
  if (!skill) notFound();

  const session = await auth.api.getSession({ headers: await headers() });
  const userId = session?.user?.id as string | undefined;

  const hasPractice =
    (await getSkillPracticeCount({ unitId: unit.id, skill })) > 0;

  const progress = userId
    ? await getSkillSmartScore({
        userId,
        unitId: unit.id,
        skill,
      })
    : null;

  const teachPack = getUnitTeachPack(unit.number);
  const chapterHint = hintForSkill(skill.key, teachPack.skillHints);
  const level = progress?.level ?? 1;
  const smartScore = progress?.smartScore ?? 0;
  const statusText = progress ? smartScoreLabel(progress.smartScore) : null;
  const practiceHref = `/path/${unit.number}/${skill.key}/practice`;
  const learnBackHref = `/path/${unit.number}`;

  const custom = getSkillLesson(unit.number, skill.key);
  if (!custom) notFound();

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href={learnBackHref}
        className="text-sm font-semibold text-brand hover:underline"
      >
        ← Back to Unit {unit.number}
      </Link>

      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-brand">
        Learn · {skill.bookLabel}
      </p>
      <h1
        className="mt-2 text-3xl font-semibold text-ink sm:text-5xl"
        style={{ fontFamily: "var(--font-fraunces), serif" }}
      >
        {skill.title}
      </h1>
      <p className="mt-2 text-sm text-muted">
        Unit {unit.number} · {unit.title}
        {teachPack.focus ? ` · ${teachPack.focus}` : ""}
      </p>

      <div className="mt-8">
        <custom.Lesson
          unitNumber={unit.number}
          unitTitle={unit.title}
          practiceHref={practiceHref}
          learnBackHref={learnBackHref}
          smartScore={smartScore}
          level={level}
          statusText={statusText}
          loggedIn={Boolean(userId)}
          hasPractice={hasPractice}
          chapterHint={chapterHint}
          unitFocus={teachPack.focus}
        />
      </div>
    </main>
  );
}
