"use client";

import { FiguresBoard } from "@/lessons/shared/FiguresBoard";
import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { OughBoard } from "@/lessons/shared/OughBoard";
import {
  ExampleCallout,
  TeachSection,
  VisualChipGrid,
} from "@/lessons/shared/TeachSection";
import { FigureIcon, OughSoundChart } from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function Unit1GrammarLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow="Unit 1 · Language & Grammar"
      title="Name the device · match the –ough"
      blurb="Figures of speech and –ough words from the book — icons, boards, and enough text to learn from."
      gradient="linear-gradient(135deg,#1e3a5f 0%,#0369a1 48%,#0f6b4c 120%)"
      practiceLabel="Practice language →"
    >
      <div className="space-y-6">
        <TeachSection
          title="Figures of speech"
          lead="Spot the clue word first (like/as, is/became, opposite pairs, repeated sounds), then name the device. The board uses the same examples as your textbook blanks."
        >
          <VisualChipGrid
            items={[
              {
                title: "Simile",
                sub: "like / as",
                body: "Compares two things with like or as.",
                icon: <FigureIcon name="Simile" large />,
              },
              {
                title: "Metaphor",
                sub: "is / became",
                body: "Says one thing is another — no like or as.",
                icon: <FigureIcon name="Metaphor" large />,
              },
              {
                title: "Oxymoron",
                sub: "opposites",
                body: "Two opposite ideas sitting side by side.",
                icon: <FigureIcon name="Oxymoron" large />,
              },
            ]}
          />
          <FiguresBoard />
        </TeachSection>

        <TeachSection
          title="–ough sound families"
          lead="Group by sound, then lock the meaning. though is not through; enough means as much as you need."
        >
          <OughSoundChart />
          <OughBoard />
          <ExampleCallout label="Trap" tone="warn">
            though ≠ through
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
