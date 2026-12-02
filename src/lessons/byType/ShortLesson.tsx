"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import { ShortAnswerShape } from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function ShortTypeLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Short answers`}
      title="Answer in full · stay on the point"
      blurb="Use stem + reason + one unit detail. Then practise."
      gradient="linear-gradient(135deg,#312e81 0%,#4f46e5 48%,#0f6b4c 125%)"
      isMcq={false}
      practiceLabel="Practice short answers →"
    >
      <div className="space-y-6">
        <TeachSection
          title="The short-answer shape"
          lead="Markers want a clear answer, a because…, and something from this chapter — not a vague yes."
        >
          <ShortAnswerShape />
        </TeachSection>

        <TeachSection title="Weak vs strong">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-bad/30 bg-bad-soft/50 px-4 py-4">
              <p className="text-xs font-bold uppercase tracking-wide text-bad">Weak</p>
              <p className="mt-2 text-sm text-ink">“Yes.” / “Because.” / “People do things.”</p>
            </div>
            <div className="rounded-2xl border border-ok/30 bg-ok-soft/60 px-4 py-4">
              <p className="text-xs font-bold uppercase tracking-wide text-ok">Strong</p>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                They gathered to share news and support each other after the trouble, which shows
                how the community protected its weaker members.
              </p>
            </div>
          </div>
          <ExampleCallout label="Tip" tone="brand">
            If someone who skipped the chapter could have written it, add a unit detail.
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
