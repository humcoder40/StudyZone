"use client";

import { BeatGrid, TrapList } from "@/lessons/shared/ChapterBits";
import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import {
  ReadingFlowDiagram,
  ReadingProofWalkthrough,
} from "@/lessons/shared/Visuals";
import { getUnitLessonPack } from "@/lessons/unitLessonPacks";
import type { SkillLessonProps } from "@/lessons/types";

export function ReadingMcqTypeLesson(props: SkillLessonProps) {
  const pack = getUnitLessonPack(props.unitNumber);
  const r = pack.reading;

  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Reading`}
      title={r.title}
      blurb={r.blurb}
      gradient="linear-gradient(135deg,#0c4a6e 0%,#0284c7 48%,#0f6b4c 125%)"
      practiceLabel="Practice reading →"
    >
      <div className="space-y-6">
        <TeachSection title="Chapter story map" lead={r.storyLead}>
          <BeatGrid beats={r.beats} />
        </TeachSection>

        <TeachSection
          title="Four reading moves"
          lead="Ask → proof → kill traps → pick. Don’t start at the option list."
        >
          <ReadingFlowDiagram />
        </TeachSection>

        <TeachSection title="Traps this unit loves">
          <TrapList traps={r.traps} />
          <ExampleCallout label="Do" tone="ok">
            {r.doTip}
          </ExampleCallout>
        </TeachSection>

        <TeachSection title="Worked method">
          <ReadingProofWalkthrough />
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
