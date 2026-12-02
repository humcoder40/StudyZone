"use client";

import { OutlineSteps } from "@/lessons/shared/ChapterBits";
import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import { ShortAnswerShape } from "@/lessons/shared/Visuals";
import { getUnitLessonPack } from "@/lessons/unitLessonPacks";
import type { SkillLessonProps } from "@/lessons/types";

export function ShortTypeLesson(props: SkillLessonProps) {
  const pack = getUnitLessonPack(props.unitNumber);
  const s = pack.short;

  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Short answers`}
      title={s.title}
      blurb={s.blurb}
      gradient="linear-gradient(135deg,#312e81 0%,#4f46e5 48%,#0f6b4c 125%)"
      isMcq={false}
      practiceLabel="Practice short answers →"
    >
      <div className="space-y-6">
        <TeachSection
          title="Must appear in your answer"
          lead="If a marker who skipped the chapter could have written it, add these."
        >
          <OutlineSteps steps={s.mustUse} />
        </TeachSection>

        <TeachSection
          title="The short-answer shape"
          lead="Clear answer · because… · one unit detail."
        >
          <ShortAnswerShape />
        </TeachSection>

        <TeachSection title="Weak vs strong for this unit">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-bad/30 bg-bad-soft/50 px-4 py-4">
              <p className="text-xs font-bold uppercase tracking-wide text-bad">
                Weak
              </p>
              <p className="mt-2 text-sm text-ink">{s.weak}</p>
            </div>
            <div className="rounded-2xl border border-ok/30 bg-ok-soft/60 px-4 py-4">
              <p className="text-xs font-bold uppercase tracking-wide text-ok">
                Strong
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink">{s.strong}</p>
            </div>
          </div>
          <ExampleCallout label="Tip" tone="brand">
            Steal the shape of the strong sample — swap in the exact prompt’s
            details.
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
