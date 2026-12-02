import type { UnitSummary } from "@/lib/unitSummaries";

/** Formatted chapter summary for students. */
export function UnitSummaryCard({ summary }: { summary: UnitSummary }) {
  return (
    <section className="mt-5 overflow-hidden rounded-[1.75rem] border border-line bg-card shadow-[var(--shadow)]">
      <div className="relative overflow-hidden px-5 py-5 sm:px-6 sm:py-6">
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-brand/10 blur-2xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-12 -left-8 h-28 w-28 rounded-full bg-accent/20 blur-2xl"
          aria-hidden
        />

        <p className="relative text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
          Chapter summary · Unit {summary.unit}
        </p>
        <h2
          className="relative mt-2 text-2xl font-semibold text-ink sm:text-[1.7rem]"
          style={{ fontFamily: "var(--font-fraunces), serif" }}
        >
          What this unit is about
        </h2>
        <p className="relative mt-3 max-w-2xl text-[15px] leading-relaxed text-ink/90">
          {summary.overview}
        </p>
      </div>

      <div className="border-t border-line bg-gradient-to-b from-brand-soft/35 to-transparent px-5 py-5 sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
          Key ideas
        </p>
        <ol className="mt-4 space-y-3">
          {summary.keyIdeas.map((idea, i) => (
            <li
              key={idea}
              className="flex gap-3 rounded-2xl border border-line/80 bg-white/75 px-3.5 py-3"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-brand text-[11px] font-bold text-white">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="pt-0.5 text-sm leading-relaxed text-ink/90">{idea}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
