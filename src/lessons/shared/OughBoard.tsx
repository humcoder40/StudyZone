"use client";

/** Unit 1 book exercise C — –ough match. Reusable if other units recycle it. */
export const OUGH_ROWS = [
  { word: "though", meaning: "even if; however", rhyme: "go" },
  { word: "cough", meaning: "sudden noise from the throat", rhyme: "off" },
  { word: "rough", meaning: "not smooth", rhyme: "off" },
  { word: "enough", meaning: "as much as needed", rhyme: "uff" },
  { word: "thought", meaning: "an idea", rhyme: "ot" },
  { word: "through", meaning: "pass from one side to another", rhyme: "oo" },
] as const;

export function OughBoard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      <div className="grid grid-cols-[1fr_1.4fr_0.7fr] bg-brand px-3 py-2 text-[11px] font-bold uppercase tracking-wide text-white sm:px-4">
        <span>–ough word</span>
        <span>Meaning</span>
        <span className="text-right">Sound tip</span>
      </div>
      {OUGH_ROWS.map((row, i) => (
        <div
          key={row.word}
          className={`grid grid-cols-[1fr_1.4fr_0.7fr] items-center px-3 py-2.5 text-sm sm:px-4 ${
            i % 2 === 0 ? "bg-card" : "bg-bg-deep/50"
          }`}
        >
          <span className="font-bold text-ink">{row.word}</span>
          <span className="text-ink/90">{row.meaning}</span>
          <span className="text-right text-xs font-semibold text-brand">
            ~{row.rhyme}
          </span>
        </div>
      ))}
    </div>
  );
}
