"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, RuleGrid, TeachSection } from "@/lessons/shared/TeachSection";
import {
  GlossaryOppositeTrap,
  VocabFlowDiagram,
} from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function GlossaryTypeLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Word meanings`}
      title="Own the word before the quiz"
      blurb="A word sticks when you know what it means, what job it does, and how you’d use it in a sentence — not just a one-word synonym."
      gradient="linear-gradient(135deg,#1e3a8a 0%,#2563eb 48%,#0f6b4c 125%)"
      practiceLabel="Practice word meanings →"
    >
      <div className="space-y-6">
        <TeachSection
          title="How to crack a glossary word"
          lead="Use the same three steps every time: read the whole line for a hint, check if you need a noun/verb/adjective, then pick the option that fits both meaning and grammar."
        >
          <VocabFlowDiagram />
          <RuleGrid
            items={[
              {
                title: "Context first",
                body: "The sentence usually drops a hint — a feeling, a cause, or an opposite. Don’t grab the option that just sounds smart.",
                color: "#2563eb",
              },
              {
                title: "Part of speech",
                body: "If the blank needs a noun, an adjective is still wrong even when the topic feels close. Match the word’s job.",
                color: "#0f6b4c",
              },
              {
                title: "Near-miss traps",
                body: "Quizzes love opposites and look-alike spellings. Ask yourself: does this choice flip the meaning?",
                color: "#c2410c",
              },
              {
                title: "Own sentence",
                body: "After you learn a meaning, say one short sentence of your own. If you can use it out loud, you’ve got it.",
                color: "#7c3aed",
              },
            ]}
          />
        </TeachSection>

        <TeachSection
          title="The opposite trap"
          lead="A lot of wrong options aren’t random — they flip the real meaning. Spot the flip, then lock a clear chapter meaning."
        >
          <GlossaryOppositeTrap />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { w: "courage", m: "bravery when a situation is hard or frightening" },
              { w: "grateful", m: "thankful for help or kindness" },
              { w: "humble", m: "not proud or showy · modest about success" },
              { w: "gather", m: "bring people or things together in one place" },
            ].map((c) => (
              <div key={c.w} className="rounded-2xl border border-line bg-white px-4 py-4">
                <p
                  className="text-xl font-bold text-ink"
                  style={{ fontFamily: "var(--font-fraunces), serif" }}
                >
                  {c.w}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{c.m}</p>
              </div>
            ))}
          </div>
          <ExampleCallout label="Revision habit" tone="brand">
            Cover the meaning, say it from memory, then uncover and check.
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
