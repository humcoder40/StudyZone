"use client";

import { OutlineSteps } from "@/lessons/shared/ChapterBits";
import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import { ReformChainDiagram, ShortAnswerShape } from "@/lessons/shared/Visuals";
import { getUnitLessonPack } from "@/lessons/unitLessonPacks";
import type { SkillLessonProps } from "@/lessons/types";

export function Unit1ShortLesson(props: SkillLessonProps) {
  const s = getUnitLessonPack(1).short;

  return (
    <LessonFrame
      props={props}
      eyebrow="Unit 1 · Short questions"
      title={s.title}
      blurb={s.blurb}
      gradient="linear-gradient(135deg,#422006 0%,#92400e 40%,#0f6b4c 125%)"
      isMcq={false}
      practiceLabel="Practice short answers →"
    >
      <div className="space-y-6">
        <TeachSection
          title="Cause → reform map"
          lead="Strong answers walk this chain — don’t stop at “women got rights.”"
        >
          <ReformChainDiagram />
        </TeachSection>

        <TeachSection title="Must appear in your answer">
          <OutlineSteps steps={s.mustUse} />
        </TeachSection>

        <TeachSection
          title="Answer shape"
          lead="Stem + reason + a unit detail (inherit, consent, guardians, emancipation)."
        >
          <ShortAnswerShape />
        </TeachSection>

        <TeachSection title="Weak vs strong">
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
            Steal the strong sample’s shape — swap in the prompt’s exact ask.
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
