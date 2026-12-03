import Link from "next/link";
import {
  CONCEPT_SKILL_LABEL,
  type UnitTeachPack,
} from "@/lib/unitTeach";

/** Chapter idea cards → open the matching Learn skill. */
export function UnitConceptMap({
  unitNumber,
  pack,
  availableKeys,
}: {
  unitNumber: number;
  pack: UnitTeachPack;
  /** Skill keys that actually have practice items for this unit. */
  availableKeys: string[];
}) {
  if (pack.concepts.length === 0) return null;

  const available = new Set(availableKeys);

  return (
    <section className="sz-surface rounded-[1.5rem] p-4 sm:p-5">
      <div className="mb-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
          Chapter map
        </p>
        <h2
          className="mt-1 text-xl font-semibold text-ink sm:text-2xl"
          style={{ fontFamily: "var(--font-fraunces), serif" }}
        >
          {pack.focus}
        </h2>
        <p className="mt-1 text-sm text-muted">
          Tap a card to open Learn for that idea.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {pack.concepts.map((c) => {
          const live = available.has(c.opens);
          const skillLabel = CONCEPT_SKILL_LABEL[c.opens] ?? c.opens;
          const inner = (
            <>
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold text-ink">{c.label}</p>
                <span className="shrink-0 rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand">
                  {skillLabel}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">{c.detail}</p>
              <p className="mt-3 text-xs font-semibold text-brand">
                {live ? "Open Learn →" : "Coming soon"}
              </p>
            </>
          );

          if (!live) {
            return (
              <div
                key={`${c.label}-${c.opens}`}
                className="rounded-2xl border border-line bg-paper-2/70 px-3.5 py-3 opacity-60"
              >
                {inner}
              </div>
            );
          }

          return (
            <Link
              key={`${c.label}-${c.opens}`}
              href={`/path/${unitNumber}/${c.opens}`}
              className="rounded-2xl border border-line bg-paper px-3.5 py-3 shadow-[0_3px_0_rgba(21,36,28,0.08)] transition hover:-translate-y-0.5 hover:border-brand/45"
            >
              {inner}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
