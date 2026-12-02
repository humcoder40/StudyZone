"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, RuleGrid, TeachSection } from "@/lessons/shared/TeachSection";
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
      blurb="Reading questions are fair when you treat them like evidence hunts. Learn the four moves, then practise."
      gradient="linear-gradient(135deg,#0c4a6e 0%,#0284c7 48%,#0f6b4c 125%)"
      practiceLabel="Practice reading →"
    >
      <div className="space-y-6">
        <TeachSection
          title="Four reading moves"
          lead="Don’t jump straight to the choices. Get used to this order: figure out what the question wants, find a line that proves it, toss the traps, then check the mood matches the writer."
        >
          <ReadingFlowDiagram />
          <RuleGrid
            items={[
              {
                title: "Find the ask",
                body: "Underline who / what / why / how — or “according to the writer.” That tells you exactly what proof to hunt.",
                color: "#0284c7",
              },
              {
                title: "Scan for proof",
                body: "Go back to the passage and put your finger on a supporting line. If you can’t point to it, you’re guessing.",
                color: "#0369a1",
              },
              {
                title: "Kill traps",
                body: "Cross out choices that twist one word, invent a detail, or answer a different question than the one asked.",
                color: "#c2410c",
              },
              {
                title: "Match tone",
                body: "Is the writer proud, urgent, hopeful, or critical? A choice with the wrong mood is usually wrong — even if a few words match.",
                color: "#0f6b4c",
              },
            ]}
          />
        </TeachSection>

        <TeachSection
          title="Worked example"
          lead="Same three steps: read the ask, find a proof line, pick the choice that matches that line."
        >
          <ReadingProofWalkthrough />
          <div className="grid gap-3 sm:grid-cols-2">
            <ExampleCallout label="Do" tone="ok">
              Point to a line in the passage before you tap an answer.
            </ExampleCallout>
            <ExampleCallout label="Common traps" tone="warn">
              Opposite meanings · random details · wrong mood · facts from outside the text
            </ExampleCallout>
          </div>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
