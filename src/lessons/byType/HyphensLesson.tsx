"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import {
  FixCompareChart,
  HyphenDecisionTree,
  HyphenGlueDiagram,
} from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function HyphensLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Hyphens`}
      title="Join words that belong together"
      blurb="Glue describing words before a noun — or keep set compounds like mother-in-law."
      gradient="linear-gradient(135deg,#0f172a 0%,#334155 45%,#0f6b4c 125%)"
      practiceLabel="Practice hyphens →"
    >
      <div className="space-y-6">
        <TeachSection title="What a hyphen is for">
          <HyphenGlueDiagram />
        </TeachSection>

        <TeachSection
          title="Decision map"
          lead="Describing phrase before a noun → hyphenate. Set compound → keep its hyphens."
        >
          <HyphenDecisionTree />
        </TeachSection>

        <TeachSection title="Book-style fixes">
          <FixCompareChart
            rows={[
              { bad: "part time job", good: "part-time job" },
              { bad: "well deserved speech", good: "well-deserved speech" },
              { bad: "mother in law", good: "mother-in-law" },
              { bad: "check in desk", good: "check-in desk" },
            ]}
          />
          <ExampleCallout label="Watch out" tone="warn">
            After a verb you often need no hyphen: “The speech was well deserved.”
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
