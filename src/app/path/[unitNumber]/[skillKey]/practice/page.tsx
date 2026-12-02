import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { PracticeShell } from "@/components/PracticeShell";
import { SkillPractice } from "@/components/SkillPractice";
import { AiAnswerPanel } from "@/components/AiAnswerPanel";
import { auth } from "@/lib/auth";
import {
  buildMcqSetFromQuestions,
  buildShortQuestionsFromQuestions,
  getSkillSmartScore,
  getUnitByNumber,
  getQuestionsForSkill,
  parseSkillKey,
} from "@/lib/path";
import { SMART_SCORE_TARGET } from "@/lib/smartScore";

export const dynamic = "force-dynamic";

export default async function SkillPracticePage({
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
  const initialUser = session?.user
    ? { name: session.user.name, email: session.user.email }
    : null;

  const questions = await getQuestionsForSkill({ unitId: unit.id, skill });
  const learnHref = `/path/${unit.number}/${skill.key}`;

  if (questions.length === 0) {
    return (
      <PracticeShell
        eyebrow={`Unit ${unit.number}`}
        title={skill.title}
        initialUser={initialUser}
      >
        <p className="mb-4 text-sm leading-relaxed text-muted">
          No book exercises are loaded for this skill yet.
        </p>
        <Link
          href={learnHref}
          className="text-sm font-semibold text-brand hover:underline"
        >
          ← Back to Learn
        </Link>
      </PracticeShell>
    );
  }

  if (skill.kind === "mcq") {
    const set = buildMcqSetFromQuestions({ questions, skill });
    const progress = userId
      ? await getSkillSmartScore({
          userId,
          unitId: unit.id,
          skill,
        })
      : { smartScore: 0 };

    return (
      <PracticeShell
        eyebrow={`Unit ${unit.number}`}
        title={skill.title}
        initialUser={initialUser}
      >
        <p className="mb-4 text-sm leading-relaxed text-muted">
          Answer carefully — aim for a SmartScore of{" "}
          <strong>{SMART_SCORE_TARGET}</strong>. Wrong answers still teach you
          with a short explanation.
        </p>
        <SkillPractice
          set={set}
          unitId={unit.id}
          unitNumber={unit.number}
          skillKey={skill.key}
          skillTitle={skill.title}
          initialSmartScore={progress.smartScore}
          learnHref={learnHref}
        />
      </PracticeShell>
    );
  }

  const shorts = buildShortQuestionsFromQuestions({ questions });
  return (
    <PracticeShell
      eyebrow={`Unit ${unit.number}`}
      title={skill.title}
      initialUser={initialUser}
    >
      <p className="mb-4 text-sm leading-relaxed text-muted">
        These prompts come from your textbook. Type your answer, open the model
        key, or get feedback on your writing.
      </p>
      <div className="grid gap-5">
        {shorts.map((q) => (
          <AiAnswerPanel
            key={q.id}
            kind="short"
            questionId={q.id}
            prompt={q.prompt}
            modelAnswer={q.modelAnswer}
            chapterHint={q.chapterHint}
          />
        ))}
      </div>
      <Link
        href={learnHref}
        className="mt-6 inline-block text-sm font-semibold text-brand hover:underline"
      >
        ← Back to Learn
      </Link>
    </PracticeShell>
  );
}
