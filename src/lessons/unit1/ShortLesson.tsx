"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, TeachSection } from "@/lessons/shared/TeachSection";
import { ReformChainDiagram, ShortAnswerShape } from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function Unit1ShortLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow="Unit 1 · Short questions"
      title="Reform chain · full-sentence answers"
      blurb="Past → teaching → reforms for women, orphans, and slaves. Write with that map."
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

        <TeachSection
          title="Answer shape"
          lead="Stem + reason + a unit detail (inherit, consent, guardians, emancipation)."
        >
          <ShortAnswerShape />
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-bad/30 bg-bad-soft/50 px-4 py-4">
              <p className="text-xs font-bold uppercase tracking-wide text-bad">Weak</p>
              <p className="mt-2 text-sm text-ink">“Women got rights.” / “Slavery ended somehow.”</p>
            </div>
            <div className="rounded-2xl border border-ok/30 bg-ok-soft/60 px-4 py-4">
              <p className="text-xs font-bold uppercase tracking-wide text-ok">Strong</p>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                Islam granted women rights to own and inherit property and to consent to marriage,
                which protected their dignity where those rights had often been denied.
              </p>
            </div>
          </div>
          <ExampleCallout label="Detail bank" tone="brand">
            inherit · consent · accountable guardians · emancipation
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
