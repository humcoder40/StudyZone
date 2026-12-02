"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import { EditPassMeter } from "@/lessons/shared/Visuals";
import { getUnitLessonPack } from "@/lessons/unitLessonPacks";
import type { SkillLessonProps } from "@/lessons/types";

export function EditLesson(props: SkillLessonProps) {
  const pack = getUnitLessonPack(props.unitNumber);
  const e = pack.edit;

  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Edit & proofread`}
      title={e.title}
      blurb={e.blurb}
      gradient="linear-gradient(135deg,#7f1d1d 0%,#b91c1c 40%,#0f6b4c 130%)"
      isMcq={false}
      practiceLabel="Practice editing →"
    >
      <div className="space-y-6">
        <TeachSection title="Three editing passes">
          <EditPassMeter />
        </TeachSection>

        <TeachSection title="Messy → clean (this chapter)">
          <div className="grid gap-3 lg:grid-cols-2">
            <div className="rounded-2xl border border-bad/30 bg-bad-soft/50 px-4 py-4">
              <p className="text-xs font-bold uppercase tracking-wide text-bad">
                Before
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink">{e.before}</p>
            </div>
            <div className="rounded-2xl border border-ok/30 bg-ok-soft/60 px-4 py-4">
              <p className="text-xs font-bold uppercase tracking-wide text-ok">
                After
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink">{e.after}</p>
            </div>
          </div>
          <ExampleCallout label="Watch" tone="brand">
            {e.tip}
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
