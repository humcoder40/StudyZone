"use client";

import { FiguresBoard } from "@/lessons/shared/FiguresBoard";
import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import { SimileMetaphorFork } from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function FiguresLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Figures of speech`}
      title="Name the device · see the clue"
      blurb="Hunt like/as, is/became, opposites, or sound — then name the device."
      gradient="linear-gradient(135deg,#1e3a5f 0%,#0369a1 48%,#0f6b4c 120%)"
      practiceLabel="Practice figures of speech →"
    >
      <div className="space-y-6">
        <TeachSection
          title="Simile or metaphor?"
          lead="like / as → simile. Direct comparison without those words → metaphor."
        >
          <SimileMetaphorFork />
        </TeachSection>

        <TeachSection title="Book examples">
          <FiguresBoard />
          <ExampleCallout label="Tip" tone="brand">
            Underline like / as / is / became / opposite pairs / repeated sounds before you choose.
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
