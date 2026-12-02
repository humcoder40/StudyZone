"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import { EditPassMeter } from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function EditLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Edit & proofread`}
      title="Hunt errors · rewrite clean"
      blurb="Three passes: capitals · verbs · spelling. Then hand in the clean draft."
      gradient="linear-gradient(135deg,#7f1d1d 0%,#b91c1c 40%,#0f6b4c 130%)"
      isMcq={false}
      practiceLabel="Practice editing →"
    >
      <div className="space-y-6">
        <TeachSection title="Three editing passes">
          <EditPassMeter />
        </TeachSection>

        <TeachSection title="Messy → clean">
          <div className="grid gap-3 lg:grid-cols-2">
            <div className="rounded-2xl border border-bad/30 bg-bad-soft/50 px-4 py-4">
              <p className="text-xs font-bold uppercase tracking-wide text-bad">Before</p>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                yesterday me and my friend go to the park. we seen a group of kids. It was realy
                fun We were disapointed
              </p>
            </div>
            <div className="rounded-2xl border border-ok/30 bg-ok-soft/60 px-4 py-4">
              <p className="text-xs font-bold uppercase tracking-wide text-ok">After</p>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                Yesterday my friend and I went to the park. We saw a group of kids. It was really
                fun. We were disappointed.
              </p>
            </div>
          </div>
          <ExampleCallout label="Submit" tone="brand">
            Hand in the clean paragraph — not a strike-through draft.
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
