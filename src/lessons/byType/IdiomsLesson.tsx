"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, RuleGrid, TeachSection } from "@/lessons/shared/TeachSection";
import { IdiomBridgeDiagram } from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function IdiomsLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Idioms`}
      title="Meaning ≠ word-for-word"
      blurb="An idiom paints a picture, but speakers mean something else. Learn both sides — the picture and the real meaning."
      gradient="linear-gradient(135deg,#4c1d95 0%,#7c3aed 45%,#0f6b4c 130%)"
      isMcq={false}
      practiceLabel="Practice idioms →"
    >
      <div className="space-y-6">
        <TeachSection
          title="What an idiom is"
          lead="An idiom is a fixed phrase you can’t decode word-by-word. “I’m in over my head” doesn’t mean water covered your hair — it means the task feels too hard. Quizzes almost always want that real meaning, not the picture."
        >
          <IdiomBridgeDiagram />
          <RuleGrid
            items={[
              {
                title: "Literal picture",
                body: "Notice the image first — ice breaking, cake, water over your head. That picture is just a memory hook.",
                color: "#7c3aed",
              },
              {
                title: "Real meaning",
                body: "Then lock what people actually mean. That second layer is what you write or choose on the quiz.",
                color: "#0f6b4c",
              },
              {
                title: "Fixed wording",
                body: "You usually can’t swap the words around. “Break the ice” stays that way — not “crack the frost.”",
                color: "#0369a1",
              },
              {
                title: "Context check",
                body: "If a word-for-word reading sounds silly in the sentence, you’re looking at an idiom.",
                color: "#c2410c",
              },
            ]}
          />
        </TeachSection>

        <TeachSection
          title="Picture → meaning map"
          lead="Learn both sides. Practice will ask you to connect them either way — picture to meaning, or meaning to picture."
        >
          <div className="grid gap-3">
            {[
              { pic: "break the ice", mean: "start a friendly conversation · ease tension" },
              { pic: "piece of cake", mean: "something very easy to do" },
              { pic: "in over my head", mean: "facing a task that feels too difficult" },
              { pic: "once in a blue moon", mean: "very rarely" },
            ].map((row) => (
              <div
                key={row.pic}
                className="grid items-center gap-2 rounded-2xl border border-line bg-white px-4 py-4 sm:grid-cols-[1fr_auto_1.3fr]"
              >
                <p
                  className="text-lg font-bold text-ink"
                  style={{ fontFamily: "var(--font-fraunces), serif" }}
                >
                  {row.pic}
                </p>
                <p className="hidden text-xl font-black text-brand sm:block">→</p>
                <p className="text-sm leading-relaxed text-muted sm:text-base">{row.mean}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <ExampleCallout label="Strong answer" tone="ok">
              “In over my head” means the speaker feels the work is too difficult to handle.
            </ExampleCallout>
            <ExampleCallout label="Weak answer" tone="warn">
              Only restating the picture (“water over the head”) misses the idiom.
            </ExampleCallout>
          </div>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
