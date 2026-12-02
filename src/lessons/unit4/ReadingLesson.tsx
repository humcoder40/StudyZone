"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, RuleGrid, TeachSection } from "@/lessons/shared/TeachSection";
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
      blurb="Before the book MCQs, lock the climate story: cause, effect, global goal, and what you can do."
      gradient="linear-gradient(135deg,#0c4a6e 0%,#0369a1 42%,#ea580c 125%)"
      practiceLabel="Practice reading MCQs →"
    >
      <div className="space-y-6">
        <TeachSection
          title="Five ideas every MCQ maps to"
          lead="Unit 4’s “Choose the correct option” questions aren’t random. Almost every stem points back to one of these ideas. Read them as one story — cause feeds warming, effects follow, and action is what we do about it."
        >
          <ClimateChainChart />
          <RuleGrid
            items={[
              {
                title: "Action",
                body: "Cut emissions and protect the Earth now — waiting only makes the problem harder.",
                color: "#0c4a6e",
              },
              {
                title: "Cause",
                body: "A big driver in the essay is burning fossil fuels, which traps heat in the air.",
                color: "#9a3412",
              },
              {
                title: "Paris goal",
                body: "Keep global warming below 2°C — a shared goal countries agreed to aim for.",
                color: "#0369a1",
              },
              {
                title: "Effects",
                body: "Melting glaciers, rising seas, and harsher extremes are results — not the original cause.",
                color: "#ea580c",
              },
              {
                title: "Your choices",
                body: "Things like public transport, careful energy use, and backing planet protection count.",
                color: "#0f6b4c",
              },
              {
                title: "Urgency",
                body: "What we choose now shapes the climate you’ll live in tomorrow.",
                color: "#7c3aed",
              },
            ]}
          />
        </TeachSection>

        <TeachSection
          title="Sort before you choose"
          lead="Ideas from this essay fall into three buckets. If the question asks for a cause, don’t pick an action."
        >
          <CauseEffectActionSorter />
          <div className="grid gap-3 sm:grid-cols-2">
            <ExampleCallout label="Paris lock" tone="brand">
              Keep warming below 2°C
            </ExampleCallout>
            <ExampleCallout label="Common trap" tone="warn">
              Planting trees or using buses can be good actions — but they are not the main cause of warming in this essay.
            </ExampleCallout>
          </div>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
