"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export type SortItem = { id: string; label: string; bucket: string };
export type SortBucket = { id: string; label: string; color?: string };

/** Tap chip → tap bucket (mobile-friendly IXL/Khan style sort). */
export function TapSort({
  items,
  buckets,
  onComplete,
}: {
  items: SortItem[];
  buckets: SortBucket[];
  onComplete?: () => void;
}) {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState<string | null>(null);
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [shake, setShake] = useState<string | null>(null);

  const remaining = useMemo(
    () => items.filter((i) => !placed[i.id]),
    [items, placed],
  );
  const doneCount = Object.keys(placed).length;
  const allDone = doneCount === items.length;

  function placeIn(bucketId: string) {
    if (!selected) return;
    const item = items.find((i) => i.id === selected);
    if (!item) return;
    if (item.bucket !== bucketId) {
      setShake(bucketId);
      window.setTimeout(() => setShake(null), 400);
      return;
    }
    const next = { ...placed, [item.id]: bucketId };
    setPlaced(next);
    setSelected(null);
    if (Object.keys(next).length === items.length) onComplete?.();
  }

  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold text-muted">
        Tap a chip, then tap its bucket · {doneCount}/{items.length}
      </p>
      <div className="flex flex-wrap gap-2">
        {remaining.map((i) => (
          <button
            key={i.id}
            type="button"
            onClick={() => setSelected(i.id)}
            className={`rounded-2xl border px-3 py-2 text-sm font-semibold ${
              selected === i.id
                ? "border-brand bg-brand text-white"
                : "border-line bg-white text-ink"
            }`}
          >
            {i.label}
          </button>
        ))}
        {remaining.length === 0 ? (
          <p className="text-sm font-semibold text-ok">All sorted — nice.</p>
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {buckets.map((b) => {
          const inBucket = items.filter((i) => placed[i.id] === b.id);
          return (
            <motion.button
              key={b.id}
              type="button"
              onClick={() => placeIn(b.id)}
              animate={
                reduce
                  ? undefined
                  : shake === b.id
                    ? { x: [0, -4, 4, -4, 4, 0] }
                    : { x: 0 }
              }
              className={`min-h-[100px] rounded-2xl border-2 border-dashed p-3 text-left transition ${
                selected
                  ? "border-brand/50 bg-brand-soft/40"
                  : "border-line bg-bg-deep/40"
              }`}
            >
              <p className="text-xs font-bold uppercase tracking-wide text-brand">
                {b.label}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {inBucket.map((i) => (
                  <span
                    key={i.id}
                    className="rounded-full bg-ok-soft px-2.5 py-1 text-xs font-semibold text-ok"
                  >
                    {i.label}
                  </span>
                ))}
              </div>
            </motion.button>
          );
        })}
      </div>
      {allDone ? null : null}
    </div>
  );
}
