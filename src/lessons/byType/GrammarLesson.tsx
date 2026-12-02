"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, RuleGrid, TeachSection } from "@/lessons/shared/TeachSection";
import {
  GrammarClueChecklist,
  SentenceJobsDiagram,
} from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function GrammarTypeLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Grammar`}
      title="See the pattern · then pick"
      blurb="Grammar gets easier when you can spot the jobs in a sentence. Peek at the pattern below, then try the questions."
      gradient="linear-gradient(135deg,#3f1d0d 0%,#9a3412 45%,#0f6b4c 125%)"
      practiceLabel="Practice grammar →"
    >
      <div className="space-y-6">
        <TeachSection
          title="Sentence jobs"
          lead="Most grammar questions ask: who is this about, what are they doing, and what is getting done? Label those three first."
        >
          <SentenceJobsDiagram />
          <RuleGrid
            items={[
              {
                title: "Agreement",
                body: "One person → walks. More than one → walk. Match the verb to the real subject, not a middle phrase.",
                color: "#9a3412",
              },
              {
                title: "Tense",
                body: "yesterday / last week → past (went, saw). “Gone” needs have or has beside it.",
                color: "#0369a1",
              },
              {
                title: "Articles",
                body: "a / an for one new countable thing. the when you both know which one you mean.",
                color: "#0f6b4c",
              },
              {
                title: "Pronouns",
                body: "Doer → my friend and I. Use myself / herself only when the same person is doer and receiver.",
                color: "#c2410c",
              },
            ]}
          />
        </TeachSection>

        <TeachSection
          title="Check these three clues"
          lead="Run this quick check, then look at the fixed pairs."
        >
          <GrammarClueChecklist />
          <div className="space-y-2">
            {[
              {
                clue: "Time → past",
                bad: "Yesterday we go to the park.",
                good: "Yesterday we went to the park.",
              },
              {
                clue: "He → walks",
                bad: "He walk to school every day.",
                good: "He walks to school every day.",
              },
              {
                clue: "Doer → I",
                bad: "Me and Ali finished the task.",
                good: "Ali and I finished the task.",
              },
            ].map((row) => (
              <div
                key={row.good}
                className="rounded-2xl border border-line bg-white px-4 py-3"
              >
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-brand">
                  {row.clue}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  <p className="text-sm text-bad line-through">{row.bad}</p>
                  <p className="text-sm font-bold text-ok">{row.good}</p>
                </div>
              </div>
            ))}
          </div>
          <ExampleCallout label="Before you choose" tone="brand">
            Circle the time word and the subject first.
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
