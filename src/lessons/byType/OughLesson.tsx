"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { OughBoard } from "@/lessons/shared/OughBoard";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import { OughSoundChart } from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function OughLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · –ough words`}
      title="Same letters · different sounds"
      blurb="Group by sound, then lock each meaning. though ≠ through."
      gradient="linear-gradient(135deg,#422006 0%,#92400e 40%,#0f6b4c 125%)"
      practiceLabel="Practice –ough match →"
    >
      <div className="space-y-6">
        <TeachSection title="Sound families">
          <OughSoundChart />
        </TeachSection>

        <TeachSection title="Meaning board">
          <OughBoard />
          <ExampleCallout label="Trap" tone="warn">
            though = however · through = from end to end
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
