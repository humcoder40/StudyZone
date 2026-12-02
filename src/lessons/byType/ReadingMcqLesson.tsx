"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import {
  ReadingFlowDiagram,
  ReadingProofWalkthrough,
} from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function ReadingMcqTypeLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Reading comprehension`}
      title="Prove it from the passage"
      blurb="Ask → proof → kill traps → pick. Don’t start at the option list."
      gradient="linear-gradient(135deg,#0c4a6e 0%,#0284c7 48%,#0f6b4c 125%)"
      practiceLabel="Practice reading →"
    >
      <div className="space-y-6">
        <TeachSection
          title="Four reading moves"
          lead="Find what the stem asks, point to a line, cross out twists, then check the mood."
        >
          <ReadingFlowDiagram />
        </TeachSection>

        <TeachSection title="Worked example">
          <ReadingProofWalkthrough />
          <div className="grid gap-3 sm:grid-cols-2">
            <ExampleCallout label="Do" tone="ok">
              Finger on a proof line before you tap.
            </ExampleCallout>
            <ExampleCallout label="Traps" tone="warn">
              Opposite meanings · random details · wrong mood · outside facts
            </ExampleCallout>
          </div>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
