import type { Beat } from "@/lessons/unitLessonPacks";

export function BeatGrid({ beats }: { beats: Beat[] }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {beats.map((b) => (
        <div
          key={b.label}
          className="rounded-2xl border border-line bg-white/80 px-4 py-3"
        >
          <p className="text-sm font-semibold text-ink">{b.label}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">{b.detail}</p>
        </div>
      ))}
    </div>
  );
}

export function TrapList({ traps }: { traps: string[] }) {
  return (
    <ul className="space-y-2">
      {traps.map((t) => (
        <li
          key={t}
          className="rounded-2xl border border-bad/25 bg-bad-soft/40 px-4 py-2.5 text-sm text-ink"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export function RuleCards({
  rules,
}: {
  rules: { name: string; example: string }[];
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {rules.map((r) => (
        <div
          key={r.name}
          className="rounded-2xl border border-line bg-white/80 px-4 py-3"
        >
          <p className="text-sm font-semibold text-brand">{r.name}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">{r.example}</p>
        </div>
      ))}
    </div>
  );
}

export function OutlineSteps({ steps }: { steps: string[] }) {
  return (
    <ol className="space-y-2">
      {steps.map((s, i) => (
        <li
          key={s}
          className="flex gap-3 rounded-2xl border border-line bg-white/80 px-4 py-3 text-sm text-ink"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand text-[11px] font-bold text-white">
            {i + 1}
          </span>
          <span className="pt-0.5">{s}</span>
        </li>
      ))}
    </ol>
  );
}
