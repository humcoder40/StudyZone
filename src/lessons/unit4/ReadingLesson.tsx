"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import {
  CauseEffectActionSorter,
  ClimateChainChart,
} from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function Unit4ReadingLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow="Unit 4 · Reading"
      title="The Earth: Act Now for Tomorrow"
      blurb="Cause → warming → effects and actions. Paris goal: keep warming below 2°C."
      gradient="linear-gradient(135deg,#0c4a6e 0%,#0369a1 42%,#ea580c 125%)"
      practiceLabel="Practice reading MCQs →"
    >
      <div className="space-y-6">
        <TeachSection
          title="The climate story"
          lead="Fossil fuels trap heat; effects follow; action is what we do about it."
        >
          <ClimateChainChart />
        </TeachSection>

        <TeachSection
          title="Sort before you choose"
          lead="If the stem asks for a cause, don’t pick an action."
        >
          <CauseEffectActionSorter />
          <ExampleCallout label="Trap" tone="warn">
            Buses and trees can be good actions — they are not the main cause in this essay.
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
