"use client";

import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, RuleGrid, TeachSection } from "@/lessons/shared/TeachSection";
import { EditPassMeter } from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function EditLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow={`Unit ${props.unitNumber} · Edit & proofread`}
      title="Hunt errors · rewrite clean"
      blurb="Proofreading works best as a short checklist. Learn the error families, then compare messy vs clean."
      gradient="linear-gradient(135deg,#7f1d1d 0%,#b91c1c 40%,#0f6b4c 130%)"
      isMcq={false}
      practiceLabel="Practice editing →"
    >
      <div className="space-y-6">
        <TeachSection
          title="Four error families"
          lead="School editing tasks hide mistakes in the same few buckets. Do three calm passes instead of one rushed read — capitals and stops first, then verbs and pronouns, then spelling."
        >
          <EditPassMeter />
          <RuleGrid
            items={[
              {
                title: "Capitals & stops",
                body: "Start every sentence with a capital. Names and I are capital too. End with a full stop — one clear idea per sentence.",
                color: "#b91c1c",
              },
              {
                title: "Verb forms",
                body: "Match the verb to time words: yesterday → past (saw, went). Avoid “we seen.” Check he walks / they walk.",
                color: "#0369a1",
              },
              {
                title: "Spelling",
                body: "Watch doubled letters — disappointed, really. If a word looks almost right, rewrite it slowly once.",
                color: "#c2410c",
              },
              {
                title: "Pronouns",
                body: "Prefer “my friend and I” when you’re the ones doing the action — not “me and my friend.”",
                color: "#0f6b4c",
              },
            ]}
          />
        </TeachSection>

        <TeachSection
          title="Messy draft → clean draft"
          lead="Left side shows the slips students leave in. Right side is the same story after a careful pass. The meaning stays — only the accuracy improves."
        >
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-bad/30 bg-bad-soft/50 px-5 py-5">
              <p className="text-xs font-bold uppercase tracking-wide text-bad">Before</p>
              <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">
                yesterday me and my friend go to the park. we seen a group of kids playing. It
                was realy fun We were disapointed
              </p>
            </div>
            <div className="rounded-2xl border border-ok/30 bg-ok-soft/60 px-5 py-5">
              <p className="text-xs font-bold uppercase tracking-wide text-ok">After</p>
              <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">
                Yesterday my friend and I went to the park. We saw a group of kids playing. It
                was really fun. We were disappointed.
              </p>
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              "yesterday → Yesterday (capital)",
              "me and… → my friend and I",
              "seen → saw (past tense)",
              "realy / disapointed → spelling",
            ].map((f) => (
              <div
                key={f}
                className="rounded-xl border border-line bg-white px-3 py-2.5 text-sm font-semibold text-ink"
              >
                {f}
              </div>
            ))}
          </div>
          <ExampleCallout label="When you submit" tone="brand">
            Hand in the clean paragraph — not a strike-through draft.
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
