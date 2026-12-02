"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, RuleGrid, TeachSection } from "@/lessons/shared/TeachSection";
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
      blurb="A hyphen glues words that work as one idea. Peek at the patterns, then try the practice."
      gradient="linear-gradient(135deg,#0f172a 0%,#334155 45%,#0f6b4c 125%)"
      practiceLabel="Practice hyphens →"
    >
      <div className="space-y-6">
        <TeachSection
          title="What a hyphen is for"
          lead="A hyphen (-) isn’t a pause mark. It joins words that act as one idea before a noun, or a set phrase like mother-in-law."
        >
          <HyphenGlueDiagram />
          <RuleGrid
            items={[
              {
                title: "Before a noun",
                body: "If two or more words team up to describe a noun, join them: part-time job, well-deserved award.",
                color: "#0369a1",
              },
              {
                title: "Fixed compounds",
                body: "Some words always keep hyphens — mother-in-law, check-in, editor-in-chief.",
                color: "#0f6b4c",
              },
              {
                title: "Numbers as modifiers",
                body: "Number phrases before a noun usually need hyphens: a twenty-page report.",
                color: "#c2410c",
              },
              {
                title: "Don’t invent them",
                body: "After a verb you often need none — “The speech was well deserved.”",
                color: "#64748b",
              },
            ]}
          />
        </TeachSection>

        <TeachSection
          title="Decision map"
          lead="Ask one question first: are these words one describing phrase before a noun? If yes, hyphenate. If it’s a set compound, keep its hyphens."
        >
          <HyphenDecisionTree />
        </TeachSection>

        <TeachSection
          title="Book-style fixes"
          lead="Left is the common slip; right is the form markers expect."
        >
          <FixCompareChart
            rows={[
              { bad: "part time job", good: "part-time job" },
              { bad: "well deserved speech", good: "well-deserved speech" },
              { bad: "mother in law", good: "mother-in-law" },
              { bad: "check in desk", good: "check-in desk" },
            ]}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <ExampleCallout label="Remember" tone="ok">
              Hyphen = these words stick together before the noun.
            </ExampleCallout>
            <ExampleCallout label="Watch out" tone="warn">
              Don’t put a hyphen between a verb and what follows: “She deserved the award.”
            </ExampleCallout>
          </div>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
