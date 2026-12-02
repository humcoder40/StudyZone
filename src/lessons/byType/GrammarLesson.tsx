"use client";

import { RuleCards } from "@/lessons/shared/ChapterBits";
import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import {
  GrammarClueChecklist,
  SentenceJobsDiagram,
} from "@/lessons/shared/Visuals";
import { getUnitLessonPack } from "@/lessons/unitLessonPacks";
import type { SkillLessonProps } from "@/lessons/types";

export function GrammarTypeLesson(props: SkillLessonProps) {
  const pack = getUnitLessonPack(props.unitNumber);
  const g = pack.grammar;

  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Language`}
      title={g.title}
      blurb={g.blurb}
      gradient="linear-gradient(135deg,#3f1d0d 0%,#9a3412 45%,#0f6b4c 125%)"
      practiceLabel="Practice language →"
    >
      <div className="space-y-6">
        <TeachSection title="This chapter’s language focus" lead={g.focusLead}>
          <RuleCards rules={g.rules} />
        </TeachSection>

        <TeachSection
          title="Sentence jobs"
          lead="Who is this about? What happens? What receives the action?"
        >
          <SentenceJobsDiagram />
        </TeachSection>

        <TeachSection title="Check these three clues">
          <GrammarClueChecklist />
          <ExampleCallout label="Before you choose" tone="brand">
            Circle the time word and the subject first — then apply this unit’s
            rules above.
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
