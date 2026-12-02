"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, RuleGrid, TeachSection } from "@/lessons/shared/TeachSection";
import { ParagraphStackDiagram } from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function WritingLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Writing`}
      title="Build a paragraph that flows"
      blurb="Good writing is a clear path: open strong, develop one idea, then close so it feels finished."
      gradient="linear-gradient(135deg,#134e4a 0%,#0f766e 45%,#0369a1 130%)"
      isMcq={false}
      practiceLabel="Practice writing →"
    >
      <div className="space-y-6">
        <TeachSection
          title="The three-part paragraph"
          lead="One paragraph usually does three jobs: open with a clear lead, develop the idea with reasons or tiny examples, and finish so the reader feels the point is done — not left hanging."
        >
          <ParagraphStackDiagram />
          <RuleGrid
            items={[
              {
                title: "Hook",
                body: "Open with a specific image or a clear claim. Something concrete beats “It was very nice.”",
                color: "#0f766e",
              },
              {
                title: "Body",
                body: "Two or three points, each with a tiny proof — a name, a place, or a because… clause.",
                color: "#0369a1",
              },
              {
                title: "Close",
                body: "Echo the main idea in fresh words. Don’t suddenly start a brand-new topic in the last line.",
                color: "#0f6b4c",
              },
              {
                title: "Link words",
                body: "Words like also, however, for example, and finally help a marker follow your path without getting lost.",
                color: "#c2410c",
              },
            ]}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <ExampleCallout label="Do" tone="ok">
              Stick to one idea per paragraph and back it with a concrete example.
            </ExampleCallout>
            <ExampleCallout label="Don’t" tone="warn">
              Don’t open with “In conclusion…” or dump three unrelated topics in one block.
            </ExampleCallout>
          </div>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
