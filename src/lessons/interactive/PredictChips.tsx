"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export type PredictOption = {
  id: string;
  label: string;
  correct?: boolean;
  reveal: string;
};

/** IXL-style predict → reveal. */
export function PredictChips({
  prompt,
  options,
  onDone,
}: {
  prompt: string;
  options: PredictOption[];
  onDone?: () => void;
}) {
  const reduce = useReducedMotion();
  const [picked, setPicked] = useState<string | null>(null);
  const chosen = options.find((o) => o.id === picked);

  return (
    <div>
      <p className="text-sm font-semibold text-ink">{prompt}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => {
          const on = picked === o.id;
          const showState = Boolean(picked);
          const ok = o.correct;
          return (
            <button
              key={o.id}
              type="button"
              disabled={Boolean(picked)}
              onClick={() => {
                setPicked(o.id);
                onDone?.();
              }}
              className={`rounded-2xl border px-3.5 py-2 text-sm font-semibold transition ${
                !showState
                  ? "border-line bg-white hover:border-brand/40"
                  : on && ok
                    ? "border-ok bg-ok-soft text-ok"
                    : on && !ok
                      ? "border-bad bg-bad-soft text-bad"
                      : ok
                        ? "border-ok/40 bg-ok-soft/40 text-ink"
                        : "border-line bg-white/60 text-muted"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      <AnimatePresence>
        {chosen ? (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 rounded-2xl border border-brand/20 bg-brand-soft/50 px-4 py-3 text-sm leading-relaxed text-ink/90"
          >
            {chosen.reveal}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
