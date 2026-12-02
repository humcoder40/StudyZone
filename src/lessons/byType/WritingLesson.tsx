"use client";

import { OutlineSteps } from "@/lessons/shared/ChapterBits";
import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import { ParagraphStackDiagram } from "@/lessons/shared/Visuals";
import { getUnitLessonPack } from "@/lessons/unitLessonPacks";
import type { SkillLessonProps } from "@/lessons/types";

export function WritingLesson(props: SkillLessonProps) {
  const pack = getUnitLessonPack(props.unitNumber);
  const w = pack.writing;

  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Writing`}
      title={w.title}
      blurb={w.blurb}
      gradient="linear-gradient(135deg,#134e4a 0%,#0f766e 45%,#0369a1 130%)"
      isMcq={false}
      practiceLabel="Practice writing →"
    >
      <div className="space-y-6">
        <TeachSection
          title="Your topic this unit"
          lead={w.topic}
        >
          <OutlineSteps steps={w.outline} />
        </TeachSection>

        <TeachSection
          title="The three-part paragraph"
          lead="Open clear, develop with reasons or tiny examples, close so it feels finished."
        >
          <ParagraphStackDiagram />
          <div className="grid gap-3 sm:grid-cols-2">
            <ExampleCallout label="Do" tone="ok">
              One idea per paragraph · concrete examples from this chapter
            </ExampleCallout>
            <ExampleCallout label="Don’t" tone="warn">
              Don’t open with “In conclusion…” or dump unrelated topics
            </ExampleCallout>
          </div>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
