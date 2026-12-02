import Link from "next/link";
import {
  EXERCISE_GROUPS,
  type ExerciseDef,
  type ExerciseGroup,
} from "@/lib/bookExercises";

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

  if (byGroup.length === 0) {
    return (
      <p className="mt-8 text-sm text-muted">
        No book exercises loaded for this unit yet.
      </p>
    );
  }

  return (
    <div className="mt-10 space-y-8">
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
            {items.map(({ def, count, score, label }) => (
              <Link
                key={def.key}
                href={`/ixl/${unitNumber}/${def.key}`}
                className="group overflow-hidden rounded-[1.35rem] border border-line bg-card shadow-[var(--shadow)] transition hover:-translate-y-0.5 hover:border-brand/30"
              >
                <div className="p-4 sm:p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-brand">
                    {def.bookLabel}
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
                <div className="border-t border-line bg-brand-soft/35 px-4 py-3 sm:px-5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-ink/80">
                    <span className="truncate">{label}</span>
                    <span>{score}%</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/80">
                    <div
                      className="h-full rounded-full bg-brand"
                      style={{ width: `${Math.min(100, score)}%` }}
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
