import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { ShellContinueUnit } from "@/components/AppShell";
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
    <div className="mx-auto w-full max-w-4xl">
      <ShellContinueUnit unit={{ number: unit.number, title: unit.title }} />

      <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <p className="sz-eyebrow text-brand">Learn · {skill.bookLabel}</p>
          <h1 className="mt-1 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {skill.title}
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            <Link
              href={learnBackHref}
              className="font-semibold text-brand hover:underline"
            >
              Unit {unit.number}
            </Link>{" "}
            · {unit.title}
            {teachPack.focus ? ` · ${teachPack.focus}` : ""}
          </p>
        </div>
        <ol className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide">
          <li className="rounded-full bg-brand px-3 py-1.5 text-white">
            1 · Learn
          </li>
          <li aria-hidden className="h-0.5 w-4 rounded-full bg-line" />
          <li className="rounded-full border border-line bg-paper px-3 py-1.5 text-muted">
            {hasPractice ? (
              <Link href={practiceHref} className="hover:text-brand">
                2 · Practise
              </Link>
            ) : (
              "2 · Practise"
            )}
          </li>
        </ol>
      </header>

      <div className="mt-5">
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
    </div>
  );
}
