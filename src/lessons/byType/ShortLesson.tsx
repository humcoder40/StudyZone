"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, RuleGrid, TeachSection } from "@/lessons/shared/TeachSection";
import { ShortAnswerShape } from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function ShortTypeLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Short answers`}
      title="Answer in full · stay on the point"
      blurb="Short questions still want complete sentences. Learn this shape once, then fill it with details from the unit."
      gradient="linear-gradient(135deg,#312e81 0%,#4f46e5 48%,#0f6b4c 125%)"
      isMcq={false}
      practiceLabel="Practice short answers →"
    >
      <div className="space-y-6">
        <TeachSection
          title="The short-answer shape"
          lead="Markers like answers that are clear, complete, and tied to the chapter. Aim for three parts: a direct answer, a reason, and one concrete detail from the lesson."
        >
          <ShortAnswerShape />
          <RuleGrid
            items={[
              {
                title: "Stem",
                body: "Turn the question into a statement. If they ask why, your first line should already answer why.",
                color: "#4f46e5",
              },
              {
                title: "Reason",
                body: "Add because / so that / which shows… so the marker sees your thinking, not just a yes/no.",
                color: "#0369a1",
              },
              {
                title: "Unit detail",
                body: "Name something specific from the lesson — a person, place, or moment. Vague praise doesn’t score well.",
                color: "#0f6b4c",
              },
              {
                title: "Length",
                body: "Usually two to four clear sentences is enough. Only go longer if every line adds something new.",
                color: "#c2410c",
              },
            ]}
          />
        </TeachSection>

        <TeachSection
          title="Weak vs strong"
          lead="Same kind of question, two answers. The strong one keeps the stem, gives a reason, and plants a detail a marker can tick."
        >
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-bad/30 bg-bad-soft/50 px-5 py-5">
              <p className="text-xs font-bold uppercase tracking-wide text-bad">Weak</p>
              <p className="mt-3 text-base text-ink">“Yes.” / “Because.” / “People do things sometimes.”</p>
              <p className="mt-2 text-xs text-muted">Incomplete, vague, or could fit any story.</p>
            </div>
            <div className="rounded-2xl border border-ok/30 bg-ok-soft/60 px-5 py-5">
              <p className="text-xs font-bold uppercase tracking-wide text-ok">Strong</p>
              <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">
                They gathered to share news and support each other after the trouble, which shows
                how the community protected its weaker members.
              </p>
            </div>
          </div>
          <ExampleCallout label="Before you submit" tone="brand">
            If a classmate who skipped the chapter could still have written it, add one unit-specific detail.
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
