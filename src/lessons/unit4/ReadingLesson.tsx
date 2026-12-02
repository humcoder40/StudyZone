"use client";

import { BeatGrid, TrapList } from "@/lessons/shared/ChapterBits";
import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import {
  CauseEffectActionSorter,
  ClimateChainChart,
} from "@/lessons/shared/Visuals";
import { getUnitLessonPack } from "@/lessons/unitLessonPacks";
import type { SkillLessonProps } from "@/lessons/types";

export function Unit4ReadingLesson(props: SkillLessonProps) {
  const r = getUnitLessonPack(4).reading;

  return (
    <LessonFrame
      props={props}
      eyebrow="Unit 4 · Reading"
      title={r.title}
      blurb={r.blurb}
      gradient="linear-gradient(135deg,#0c4a6e 0%,#0369a1 42%,#ea580c 125%)"
      practiceLabel="Practice reading MCQs →"
    >
      <div className="space-y-6">
        <TeachSection title="Chapter story map" lead={r.storyLead}>
          <BeatGrid beats={r.beats} />
        </TeachSection>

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
          <ExampleCallout label="Do" tone="ok">
            {r.doTip}
          </ExampleCallout>
        </TeachSection>

        <TeachSection title="Traps this unit loves">
          <TrapList traps={r.traps} />
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
