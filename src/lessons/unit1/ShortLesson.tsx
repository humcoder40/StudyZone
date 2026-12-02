"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, RuleGrid, TeachSection } from "@/lessons/shared/TeachSection";
import { ReformChainDiagram, ShortAnswerShape } from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function Unit1ShortLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow="Unit 1 · Short questions"
      title="Four pillars · full-sentence answers"
      blurb="Short answers in this unit rest on the reform chain. Peek at the map, then use the answer shape."
      gradient="linear-gradient(135deg,#422006 0%,#92400e 40%,#0f6b4c 125%)"
      isMcq={false}
      practiceLabel="Practice short answers →"
    >
      <div className="space-y-6">
        <TeachSection
          title="Cause → reform map"
          lead="A strong Unit 1 short answer usually walks this chain: an unfair past, a teaching that calls for justice, and reforms that protect women, orphans, and slaves. Keep that picture while you write."
        >
          <ReformChainDiagram />
          <RuleGrid
            items={[
              {
                title: "Before Islam",
                body: "A tribal, patriarchal society often left women without rights, exploited orphans, and treated slavery as normal.",
                color: "#78716c",
              },
              {
                title: "Women’s rights",
                body: "Women could own and inherit property, consent to marriage, get fairer divorce support, and seek knowledge.",
                color: "#ea580c",
              },
              {
                title: "Orphans & slaves",
                body: "Guardians had to be accountable, emancipation was encouraged, and people were to be treated with dignity.",
                color: "#0f6b4c",
              },
              {
                title: "Why it matters",
                body: "Justice, compassion, and equality still matter in how we talk about fairness today.",
                color: "#0369a1",
              },
            ]}
          />
        </TeachSection>

        <TeachSection
          title="Answer shape for this unit"
          lead="Use stem + reason + a unit detail. Compare the weak and strong models, then copy the strong shape in practice."
        >
          <ShortAnswerShape />
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-bad/30 bg-bad-soft/50 px-5 py-5">
              <p className="text-xs font-bold uppercase tracking-wide text-bad">Weak</p>
              <p className="mt-2 text-base text-ink">“Women got rights.” / “Slavery ended somehow.”</p>
            </div>
            <div className="rounded-2xl border border-ok/30 bg-ok-soft/60 px-5 py-5">
              <p className="text-xs font-bold uppercase tracking-wide text-ok">Strong</p>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                Islam granted women rights to own and inherit property and to consent to marriage,
                which protected their dignity in a society that had often denied those rights.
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
