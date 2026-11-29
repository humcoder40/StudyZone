import Link from "next/link";
import { notFound } from "next/navigation";
import { PracticeShell } from "@/components/PracticeShell";
import { McqQuiz } from "@/components/McqQuiz";
import { AiAnswerPanel } from "@/components/AiAnswerPanel";
import { EnToUrduPanel } from "@/components/EnToUrduPanel";
import {
  buildMcqSetFromQuestions,
  buildPairsFromQuestions,
  buildShortQuestionsFromQuestions,
  buildTranslationItemsFromQuestions,
  getIxlUnitByNumber,
  getQuestionsForIxlSkill,
  parseIxlSkillKey,
} from "@/lib/ixl";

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

  if (!hasPractice) {
    return (
      <PracticeShell
        eyebrow={`Unit ${unit.number}`}
        title={skill.title}
      >
        <p className="mb-4 text-sm leading-relaxed text-muted">
          No practice items exist for this skill yet.
        </p>
        <Link
          href={`/ixl/${unit.number}/${skill.key}`}
          className="text-sm font-semibold text-brand hover:underline"
        >
          ← Back to Learn
        </Link>
      </PracticeShell>
    );
  }

  if (skill.kind === "mcq") {
    const set = buildMcqSetFromQuestions({ questions, skill });
    return (
      <PracticeShell eyebrow={`Unit ${unit.number}`} title={skill.title}>
        <p className="mb-4 text-xs font-medium tracking-wide text-muted uppercase">
          Loaded from Neon · skill practice
        </p>
        <McqQuiz set={set} showSetSwitcher={false} />
      </PracticeShell>
    );
  }

  if (skill.kind === "short_answer") {
    const shortQuestions = buildShortQuestionsFromQuestions({ questions });
    return (
      <PracticeShell eyebrow={`Unit ${unit.number}`} title={skill.title}>
        <p className="mb-4 text-xs font-medium tracking-wide text-muted uppercase">
          Loaded from Neon · skill practice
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
        <p className="mb-4 text-xs font-medium tracking-wide text-muted uppercase">
          Loaded from Neon · skill practice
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
        <p className="mb-4 text-xs font-medium tracking-wide text-muted uppercase">
          Loaded from Neon · skill practice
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

