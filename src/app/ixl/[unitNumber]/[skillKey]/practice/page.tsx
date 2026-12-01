import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { PracticeShell } from "@/components/PracticeShell";
import { SkillPractice } from "@/components/SkillPractice";
import { AiAnswerPanel } from "@/components/AiAnswerPanel";
import { EnToUrduPanel } from "@/components/EnToUrduPanel";
import { auth } from "@/lib/auth";
import {
  buildMcqSetFromQuestions,
  buildPairsFromQuestions,
  buildShortQuestionsFromQuestions,
  buildTranslationItemsFromQuestions,
  getIxlSkillSmartScore,
  getIxlUnitByNumber,
  getQuestionsForIxlSkill,
  parseIxlSkillKey,
} from "@/lib/ixl";
import { SMART_SCORE_TARGET } from "@/lib/smartScore";

export const dynamic = "force-dynamic";

export default async function IxlSkillPracticePage({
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

  const questions = await getQuestionsForIxlSkill({ unitId: unit.id, skill });
  const hasPractice = questions.length > 0;
  const learnHref = `/ixl/${unit.number}/${skill.key}`;

  if (!hasPractice) {
    return (
      <PracticeShell eyebrow={`Unit ${unit.number}`} title={skill.title}>
        <p className="mb-4 text-sm leading-relaxed text-muted">
          No practice items exist for this skill yet.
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
    const session = await auth.api.getSession({ headers: await headers() });
    const userId = session?.user?.id as string | undefined;
    const progress = userId
      ? await getIxlSkillSmartScore({
          userId,
          unitId: unit.id,
          skill,
        })
      : { smartScore: 0 };

    return (
      <PracticeShell eyebrow={`Unit ${unit.number}`} title={skill.title}>
        <p className="mb-4 text-sm leading-relaxed text-muted">
          IXL-style session: answer one question at a time. Reach SmartScore{" "}
          <strong>{SMART_SCORE_TARGET}</strong> to clear this skill.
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

  if (skill.kind === "short_answer") {
    const shortQuestions = buildShortQuestionsFromQuestions({ questions });
    return (
      <PracticeShell eyebrow={`Unit ${unit.number}`} title={skill.title}>
        <p className="mb-4 text-sm leading-relaxed text-muted">
          Open answers still use model / AI check. MCQ skills use the full
          SmartScore loop.
        </p>
        <div className="grid gap-5">
          {shortQuestions.map((q) => (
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
      </PracticeShell>
    );
  }

  if (skill.kind === "translation") {
    const items = buildTranslationItemsFromQuestions({ questions });
    const enUr = items.filter((t) => t.direction === "en-ur");
    const urEn = items.filter((t) => t.direction === "ur-en");

    return (
      <PracticeShell eyebrow={`Unit ${unit.number}`} title={skill.title}>
        <p className="mb-4 text-sm leading-relaxed text-muted">
          Open answers still use model / AI check. MCQ skills use the full
          SmartScore loop.
        </p>
        <div className="grid gap-5">
          {enUr.map((t) => (
            <EnToUrduPanel key={t.id} item={t} />
          ))}
          {urEn.map((t) => (
            <AiAnswerPanel
              key={t.id}
              kind="translation"
              questionId={t.id}
              prompt={`${t.title} — write your English translation`}
              modelAnswer={t.modelAnswer}
              sourceText={t.source}
              urduSource
            />
          ))}
        </div>
      </PracticeShell>
    );
  }

  if (skill.kind === "pair_of_words") {
    const pairs = buildPairsFromQuestions({ questions });
    return (
      <PracticeShell eyebrow={`Unit ${unit.number}`} title={skill.title}>
        <p className="mb-4 text-sm leading-relaxed text-muted">
          Open answers still use model / AI check. MCQ skills use the full
          SmartScore loop.
        </p>
        <div className="grid gap-5">
          {pairs.map((p) => (
            <AiAnswerPanel
              key={p.id}
              kind="pairs"
              questionId={p.id}
              prompt={`Use “${p.word1}” and “${p.word2}” in your own sentences.`}
              modelAnswer={`${p.word1}: ${p.modelSentences[0]}\n${p.word2}: ${p.modelSentences[1]}`}
              chapterHint={p.tip}
            />
          ))}
        </div>
      </PracticeShell>
    );
  }

  return null;
}
