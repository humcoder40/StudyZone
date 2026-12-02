"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import { IdiomBridgeDiagram } from "@/lessons/shared/Visuals";
import { getUnitLessonPack } from "@/lessons/unitLessonPacks";
import type { SkillLessonProps } from "@/lessons/types";

const FALLBACK_ROWS = [
  { pic: "break the ice", mean: "start a friendly talk · ease tension" },
  { pic: "piece of cake", mean: "very easy to do" },
  { pic: "in over my head", mean: "the task feels too difficult" },
  { pic: "once in a blue moon", mean: "very rarely" },
];

export function IdiomsLesson(props: SkillLessonProps) {
  const pack = getUnitLessonPack(props.unitNumber);
  const idioms = pack.idioms;
  const rows = idioms?.rows ?? FALLBACK_ROWS;

  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Idioms`}
      title={idioms?.title ?? "Meaning ≠ word-for-word"}
      blurb={
        idioms?.blurb ?? "Picture first, then the real meaning quizzes want."
      }
      gradient="linear-gradient(135deg,#4c1d95 0%,#7c3aed 45%,#0f6b4c 130%)"
      isMcq={false}
      practiceLabel="Practice idioms →"
    >
      <div className="space-y-6">
        <TeachSection
          title="What an idiom is"
          lead="“In over my head” isn’t about water — it means the task feels too hard."
        >
          <IdiomBridgeDiagram />
        </TeachSection>

        <TeachSection title="Picture → meaning">
          <div className="space-y-2">
            {rows.map((row) => (
              <div
                key={row.pic}
                className="grid gap-1 rounded-2xl border border-line bg-white px-4 py-3 sm:grid-cols-[1fr_auto_1.2fr] sm:items-center"
              >
                <p
                  className="font-bold text-ink"
                  style={{ fontFamily: "var(--font-fraunces), serif" }}
                >
                  {row.pic}
                </p>
                <span className="hidden text-muted sm:inline">→</span>
                <p className="text-sm text-muted">{row.mean}</p>
              </div>
            ))}
          </div>
          <ExampleCallout label="Trap" tone="warn">
            Literal picture options are almost always wrong.
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
