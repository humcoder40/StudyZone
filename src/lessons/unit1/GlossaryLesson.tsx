"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import { GlossaryFlipDeck } from "@/lessons/shared/GlossaryFlipDeck";
import { getGlossaryFlipCards } from "@/lessons/glossaryCards";
import type { SkillLessonProps } from "@/lessons/types";

export function Unit1GlossaryLesson(props: SkillLessonProps) {
  const cards = getGlossaryFlipCards(1);

  return (
    <LessonFrame
      props={props}
      eyebrow="Unit 1 · Glossary"
      title="Own the reform words"
      blurb="Flip each card · lock the meaning · notice the trap. Then practise."
      gradient="linear-gradient(135deg,#14532d 0%,#0f6b4c 45%,#a16207 120%)"
      practiceLabel="Practice glossary →"
    >
      <div className="space-y-6">
        <TeachSection
          title="Flip cards"
          lead="These six words carry the chapter: problems, duties, and change. Tap to flip — trap is on the back."
        >
          <GlossaryFlipDeck cards={cards} />
          <ExampleCallout label="Spelling near-misses" tone="warn">
            patriarchal · emancipation · oppressed — say the syllables slowly.
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
