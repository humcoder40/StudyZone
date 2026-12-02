import Link from "next/link";
import {
  EXERCISE_GROUPS,
  type ExerciseDef,
  type ExerciseGroup,
} from "@/lib/bookExercises";
import { SMART_SCORE_TARGET } from "@/lib/smartScore";

type Row = {
  def: ExerciseDef;
  count: number;
  score: number;
  label: string;
};

const GROUP_BLURB: Record<ExerciseGroup, string> = {
  Reading: "Understand the chapter text",
  Vocabulary: "Words, meanings, and idioms",
  Language: "Grammar and language tools",
  Writing: "Edit, proofread, and write",
};

function SkillRing({ score, done }: { score: number; done: boolean }) {
  const size = 44;
  const stroke = 4;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.min(100, Math.max(0, score)) / 100;
  return (
    <div className="relative h-11 w-11 shrink-0" aria-hidden>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0 -rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          className="stroke-line"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          className={done ? "stroke-accent" : "stroke-brand"}
        />
      </svg>
      <div
        className={`absolute inset-[5px] flex items-center justify-center rounded-full text-[10px] font-bold ${
          done ? "bg-accent text-ink" : "bg-brand-soft text-brand"
        }`}
      >
        {done ? "★" : `${score}`}
      </div>
    </div>
  );
}

export function UnitExerciseBoard({
  unitNumber,
  rows,
}: {
  unitNumber: number;
  rows: Row[];
}) {
  const byGroup = EXERCISE_GROUPS.map((group) => ({
    group,
    items: rows.filter((r) => r.def.group === group),
  })).filter((g) => g.items.length > 0);

  const continueRow =
    rows.find((r) => r.score > 0 && r.score < SMART_SCORE_TARGET) ??
    rows.find((r) => r.score < SMART_SCORE_TARGET) ??
    null;

  if (byGroup.length === 0) {
    return (
      <p className="mt-8 text-sm text-muted">
        No book exercises loaded for this unit yet.
      </p>
    );
  }

  return (
    <div className="mt-10 space-y-8">
      {continueRow ? (
        <Link
          href={`/path/${unitNumber}/${continueRow.def.key}`}
          className="flex items-center gap-4 rounded-[1.5rem] border border-brand/25 bg-brand-soft/45 px-4 py-4 transition hover:border-brand/40 sm:px-5"
        >
          <SkillRing
            score={continueRow.score}
            done={continueRow.score >= SMART_SCORE_TARGET}
          />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-wide text-brand">
              {continueRow.score > 0 ? "Continue" : "Start here"}
            </p>
            <p className="mt-0.5 truncate font-semibold text-ink">
              {continueRow.def.title}
            </p>
            <p className="mt-0.5 text-xs text-muted">
              {continueRow.def.bookLabel} · Learn, then practise
            </p>
          </div>
          <span className="shrink-0 text-sm font-bold text-brand">Open →</span>
        </Link>
      ) : (
        <div className="rounded-[1.35rem] border border-accent/40 bg-accent/15 px-5 py-3 text-sm font-semibold text-ink">
          Unit cleared — every exercise hit SmartScore {SMART_SCORE_TARGET}.
        </div>
      )}

      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
          Book exercises
        </h2>
        <p className="mt-1 text-sm text-ink/80">
          Organised like your textbook — open Learn, then practise.
        </p>
      </div>

      {byGroup.map(({ group, items }) => (
        <section key={group}>
          <div className="mb-3 flex items-end justify-between gap-3">
            <div>
              <h3
                className="text-xl font-semibold text-ink"
                style={{ fontFamily: "var(--font-fraunces), serif" }}
              >
                {group}
              </h3>
              <p className="mt-0.5 text-xs text-muted">{GROUP_BLURB[group]}</p>
            </div>
            <span className="rounded-full bg-brand-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand">
              {items.length} exercise{items.length === 1 ? "" : "s"}
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {items.map(({ def, count, score, label }) => {
              const done = score >= SMART_SCORE_TARGET;
              const isContinue = continueRow?.def.key === def.key;
              return (
                <Link
                  key={def.key}
                  href={`/path/${unitNumber}/${def.key}`}
                  className={`group overflow-hidden rounded-[1.35rem] border bg-card shadow-[var(--shadow)] transition hover:-translate-y-0.5 hover:border-brand/30 ${
                    isContinue
                      ? "border-brand/35 ring-1 ring-brand/15"
                      : "border-line"
                  }`}
                >
                  <div className="flex items-start gap-3 p-4 sm:p-5">
                    <SkillRing score={score} done={done} />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-brand">
                        {def.bookLabel}
                        {isContinue ? " · next" : ""}
                      </p>
                      <p className="mt-1 text-base font-semibold text-ink sm:text-lg">
                        {def.title}
                      </p>
                      <p className="mt-2 text-xs text-muted">
                        {count} item{count === 1 ? "" : "s"} ·{" "}
                        <span className="font-semibold text-brand group-hover:underline">
                          Open Learn →
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-line bg-brand-soft/35 px-4 py-3 sm:px-5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-ink/80">
                      <span className="truncate">{label}</span>
                      <span>{score}%</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
