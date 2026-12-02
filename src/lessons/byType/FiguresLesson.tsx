"use client";

import { FiguresBoard } from "@/lessons/shared/FiguresBoard";
import { LessonFrame } from "@/lessons/shared/LessonFrame";
import {
  ExampleCallout,
  TeachSection,
  VisualChipGrid,
} from "@/lessons/shared/TeachSection";
import { FigureIcon, SimileMetaphorFork } from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function FiguresLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Figures of speech`}
      title="Name the device · see the clue"
      blurb="Figures of speech paint pictures, add sound, or pack emotion. Spot the clue word, then name the pattern."
      gradient="linear-gradient(135deg,#1e3a5f 0%,#0369a1 48%,#0f6b4c 120%)"
      practiceLabel="Practice figures of speech →"
    >
      <div className="space-y-6">
        <TeachSection
          title="Device icons"
          lead="Each icon is a memory hook. Read the clue under the name, then the one-line tip. When a question quotes a line, hunt for that same clue before you choose."
        >
          <VisualChipGrid
            items={[
              {
                title: "Simile",
                sub: "like / as",
                body: "Compares two things with like or as — howling like a hungry wolf.",
                icon: <FigureIcon name="Simile" large />,
              },
              {
                title: "Metaphor",
                sub: "is / became",
                body: "Says one thing is another — no like/as — courage had turned to stone.",
                icon: <FigureIcon name="Metaphor" large />,
              },
              {
                title: "Oxymoron",
                sub: "opposites",
                body: "Pairs opposite ideas so the clash stands out — bitter sweetness.",
                icon: <FigureIcon name="Oxymoron" large />,
              },
              {
                title: "Alliteration",
                sub: "same sound",
                body: "Repeats starting sounds in nearby words — silently slipping sideways.",
                icon: <FigureIcon name="Alliteration" large />,
              },
              {
                title: "Hyperbole",
                sub: "extreme!",
                body: "Big exaggeration on purpose — bury us alive! Nobody means it literally.",
                icon: <FigureIcon name="Hyperbole" large />,
              },
              {
                title: "Onomatopoeia",
                sub: "sound word",
                body: "The word sounds like the noise itself — Crash! Bang! Whisper.",
                icon: <FigureIcon name="Onomatopoeia" large />,
              },
            ]}
          />
        </TeachSection>

        <TeachSection
          title="Simile or metaphor?"
          lead="If the line uses like or as, it’s a simile. If it compares without those words, it’s a metaphor."
        >
          <SimileMetaphorFork />
        </TeachSection>

        <TeachSection
          title="Book examples board"
          lead="Study each tile: the clue chip is what your eye should hunt, and the quoted line is the kind of example you’ll see in practice."
        >
          <FiguresBoard />
          <div className="grid gap-3 sm:grid-cols-2">
            <ExampleCallout label="Handy tip" tone="brand">
              Underline like / as / is / became / opposite pairs / repeated sounds before you choose.
            </ExampleCallout>
            <ExampleCallout label="Common trap" tone="warn">
              Simile needs like or as · metaphor compares directly without those words.
            </ExampleCallout>
          </div>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
