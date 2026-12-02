"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import { GlossaryFlipDeck } from "@/lessons/shared/GlossaryFlipDeck";
import { getGlossaryFlipCards } from "@/lessons/glossaryCards";
import { getUnitLessonPack } from "@/lessons/unitLessonPacks";
import { VocabFlowDiagram } from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function GlossaryTypeLesson(props: SkillLessonProps) {
  const cards = getGlossaryFlipCards(props.unitNumber);
  const pack = getUnitLessonPack(props.unitNumber);
  const g = pack.glossary;

  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Word meanings`}
      title={g.title}
      blurb={g.blurb}
      gradient="linear-gradient(135deg,#1e3a8a 0%,#2563eb 48%,#0f6b4c 125%)"
      practiceLabel="Practice word meanings →"
    >
      <div className="space-y-6">
        <TeachSection
          title="Flip cards"
          lead="Tap for meaning and the trap quizzes like to use. Counter shows where you are in the pack."
        >
          <GlossaryFlipDeck cards={cards} />
        </TeachSection>

        <TeachSection
          title="How to crack a glossary MCQ"
          lead="Context → word job → match. Don’t grab the option that only sounds smart."
        >
          <VocabFlowDiagram />
          <ExampleCallout label="Tip" tone="brand">
            Cover the meaning, say it from memory, then check.
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
