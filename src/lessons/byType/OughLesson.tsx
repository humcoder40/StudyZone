"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { OughBoard } from "@/lessons/shared/OughBoard";
import { ExampleCallout, RuleGrid, TeachSection } from "@/lessons/shared/TeachSection";
import { OughSoundChart } from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function OughLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · –ough words`}
      title="Same letters · different sounds"
      blurb="The ending –ough breaks normal spelling rules. Group words by sound, then lock each meaning."
      gradient="linear-gradient(135deg,#422006 0%,#92400e 40%,#0f6b4c 125%)"
      practiceLabel="Practice –ough match →"
    >
      <div className="space-y-6">
        <TeachSection
          title="Why –ough is tricky"
          lead="English kept the same letters for a few different sounds. You can’t pronounce every –ough word the same way. Learn each word’s sound family and its meaning together — that’s what the book matching exercise tests."
        >
          <OughSoundChart />
          <RuleGrid
            items={[
              {
                title: "~ go / oo",
                body: "though (even so) and through (from one side to the other) look alike — but they’re not twins.",
                color: "#0f6b4c",
              },
              {
                title: "~ off",
                body: "cough is the throat sound; rough means not smooth — or tough conditions.",
                color: "#0369a1",
              },
              {
                title: "~ uff / ot",
                body: "enough = as much as you need; thought = an idea in your mind.",
                color: "#c2410c",
              },
              {
                title: "Handy habit",
                body: "Say the word silently first, park it in a sound bubble, then pick the meaning.",
                color: "#7c3aed",
              },
            ]}
          />
        </TeachSection>

        <TeachSection
          title="Meaning board"
          lead="Your textbook links each –ough word to a short definition. Read the board slowly — practice remixes these same pairs."
        >
          <div className="rounded-2xl border border-line bg-white p-2 sm:p-4">
            <OughBoard />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <ExampleCallout label="Look-alike trap" tone="warn">
              though ≠ through — one means “however,” the other means “from end to end.”
            </ExampleCallout>
            <ExampleCallout label="Handy lock" tone="ok">
              enough ≈ as much as needed · thought ≈ an idea
            </ExampleCallout>
          </div>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
