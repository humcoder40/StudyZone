"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ProgressBeads } from "@/lessons/interactive/ProgressBeads";

export type Beat = {
  id: string;
  title: string;
  /** If true, Continue unlocks only after onUnlock from children via render prop */
  gated?: boolean;
  body: (api: { unlock: () => void; unlocked: boolean }) => ReactNode;
};

export function BeatStepper({
  beats,
  doneLabel = "You’re ready for practice",
}: {
  beats: Beat[];
  doneLabel?: string;
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [unlocked, setUnlocked] = useState<Record<string, boolean>>({});
  const beat = beats[index];
  const isLast = index >= beats.length - 1;
  const canContinue = !beat?.gated || Boolean(unlocked[beat.id]);

  if (!beat) return null;

  return (
    <div className="space-y-4 rounded-[1.5rem] border border-line bg-card p-5 shadow-[var(--shadow)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ProgressBeads total={beats.length} current={index} />
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
          Beat {index + 1}/{beats.length}
        </p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={beat.id}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: reduce ? 0.12 : 0.28 }}
        >
          <h3
            className="text-lg font-semibold text-ink sm:text-xl"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            {beat.title}
          </h3>
          <div className="mt-4">
            {beat.body({
              unlocked: Boolean(unlocked[beat.id]),
              unlock: () =>
                setUnlocked((u) => ({ ...u, [beat.id]: true })),
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          className="rounded-2xl border border-line bg-white px-4 py-2 text-sm font-semibold text-ink disabled:opacity-40"
        >
          ← Back
        </button>
        {!isLast ? (
          <button
            type="button"
            disabled={!canContinue}
            onClick={() => setIndex((i) => i + 1)}
            className="rounded-2xl bg-brand px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40"
          >
            Continue →
          </button>
        ) : (
          <motion.p
            initial={reduce ? false : { scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="rounded-2xl bg-ok-soft px-4 py-2 text-sm font-bold text-ok"
          >
            {canContinue ? `✓ ${doneLabel}` : "Finish this beat to unlock"}
          </motion.p>
        )}
      </div>
    </div>
  );
}
