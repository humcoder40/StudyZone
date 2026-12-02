"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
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
      blurb="Label subject · verb · object, then check time word and pronouns."
      gradient="linear-gradient(135deg,#3f1d0d 0%,#9a3412 45%,#0f6b4c 125%)"
      practiceLabel="Practice grammar →"
    >
      <div className="space-y-6">
        <TeachSection
          title="Sentence jobs"
          lead="Who is this about? What happens? What receives the action?"
        >
          <SentenceJobsDiagram />
        </TeachSection>

        <TeachSection title="Check these three clues">
          <GrammarClueChecklist />
          <div className="space-y-2">
            {[
              ["Yesterday we go…", "Yesterday we went…"],
              ["He walk…", "He walks…"],
              ["Me and Ali…", "Ali and I…"],
            ].map(([bad, good]) => (
              <div
                key={good}
                className="grid gap-2 rounded-2xl border border-line bg-white px-4 py-3 sm:grid-cols-2"
              >
                <p className="text-sm text-bad line-through">{bad}</p>
                <p className="text-sm font-bold text-ok">{good}</p>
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
