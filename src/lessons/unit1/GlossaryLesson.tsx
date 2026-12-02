"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import type { SkillLessonProps } from "@/lessons/types";

const WORDS = [
  {
    word: "patriarchal",
    meaning: "men hold primary power in the social system",
    trap: "Not “women hold primary power.”",
    family: "Problem",
  },
  {
    word: "oppressed",
    meaning: "treated cruelly or unfairly by those in power",
    trap: "Kind / praised options are distractors.",
    family: "Problem",
  },
  {
    word: "accountable",
    meaning: "responsible — expected to explain your actions",
    trap: "“Never explain” is the opposite.",
    family: "Duty",
  },
  {
    word: "inherit",
    meaning: "receive property or money after someone’s death",
    trap: "Borrow / hide / sell are not inherit.",
    family: "Duty",
  },
  {
    word: "emancipation",
    meaning: "being freed from restrictions (esp. slavery)",
    trap: "Not “forced into unpaid labour.”",
    family: "Change",
  },
  {
    word: "reforms",
    meaning: "changes made to improve a system or law",
    trap: "Not parties, secrets, or unchanged copies.",
    family: "Change",
  },
] as const;

export function Unit1GlossaryLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow="Unit 1 · Glossary"
      title="Own the reform words"
      blurb="These six words carry the chapter’s ideas. See the families, then lock each card."
      gradient="linear-gradient(135deg,#14532d 0%,#0f6b4c 45%,#a16207 120%)"
      practiceLabel="Practice glossary →"
    >
      <div className="space-y-6">
        <TeachSection
          title="How this glossary connects to the essay"
          lead="Unit 1 is about justice for women, orphans, and slaves. These glossary words aren’t random — each one names a problem, a duty, or a change in that story. Once the words click, the short questions get easier too."
        >
          <div className="grid gap-3 sm:grid-cols-3" aria-label="Three glossary families">
            <div className="rounded-2xl bg-[#78716c] px-4 py-5 text-center text-white">
              <p className="text-sm font-bold uppercase tracking-wide text-white/70">Problem</p>
              <p className="mt-2 text-base font-semibold">patriarchal</p>
            </div>
            <div className="rounded-2xl bg-[#0369a1] px-4 py-5 text-center text-white">
              <p className="text-sm font-bold uppercase tracking-wide text-white/70">Duty</p>
              <p className="mt-2 text-base font-semibold">accountable</p>
            </div>
            <div className="rounded-2xl bg-[#0f6b4c] px-4 py-5 text-center text-white">
              <p className="text-sm font-bold uppercase tracking-wide text-white/70">Change</p>
              <p className="mt-2 text-base font-semibold">reforms</p>
            </div>
          </div>
        </TeachSection>

        <TeachSection
          title="Word cards"
          lead="For each word, read the meaning, notice the trap quizzes like to use, then say the word aloud once."
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {WORDS.map((w) => (
              <div key={w.word} className="rounded-2xl border border-line bg-white px-4 py-4">
                <p className="text-[10px] font-bold uppercase tracking-wide text-muted">
                  {w.family}
                </p>
                <p
                  className="mt-1 text-xl font-bold text-ink"
                  style={{ fontFamily: "var(--font-fraunces), serif" }}
                >
                  {w.word}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/90">{w.meaning}</p>
                <p className="mt-2 rounded-xl bg-orange-50 px-3 py-2 text-xs leading-relaxed text-orange-900/90">
                  Trap: {w.trap}
                </p>
              </div>
            ))}
          </div>
          <ExampleCallout label="Spelling near-misses" tone="warn">
            patriarchal · emancipation · oppressed · widespread — say the syllables slowly.
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
