"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export type EliminateOption = {
  id: string;
  text: string;
  kill?: boolean;
  reason: string;
};

/** IXL-style eliminate wrong options, then lock the keeper. */
export function EliminateBoard({
  stem,
  options,
  onComplete,
}: {
  stem: string;
  options: EliminateOption[];
  onComplete?: () => void;
}) {
  const reduce = useReducedMotion();
  const [killed, setKilled] = useState<Record<string, boolean>>({});
  const [locked, setLocked] = useState(false);

  const killTargets = options.filter((o) => o.kill);
  const allKilled = killTargets.every((o) => killed[o.id]);

  function kill(id: string) {
    const opt = options.find((o) => o.id === id);
    if (!opt?.kill || killed[id] || locked) return;
    const next = { ...killed, [id]: true };
    setKilled(next);
    if (killTargets.every((o) => next[o.id])) {
      setLocked(true);
      onComplete?.();
    }
  }

  return (
    <div>
      <p className="text-sm font-medium text-ink">
        Stem: <em>{stem}</em>
      </p>
      <p className="mt-1 text-xs text-muted">
        Tap ✕ on wrong options. Name why they die.
      </p>
      <div className="mt-4 space-y-2">
        {options.map((o) => {
          const dead = killed[o.id];
          const keeper = locked && !o.kill;
          return (
            <motion.div
              key={o.id}
              layout
              className={`flex items-start gap-3 rounded-2xl border px-3 py-3 ${
                dead
                  ? "border-line bg-white/50 opacity-70"
                  : keeper
                    ? "border-ok bg-ok-soft/80"
                    : "border-line bg-white"
              }`}
            >
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-bg-deep text-xs font-bold">
                {o.id}
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className={`text-sm font-semibold text-ink ${
                    dead ? "line-through decoration-bad/60" : ""
                  }`}
                >
                  {o.text}
                </p>
                {(dead || keeper) && (
                  <motion.p
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-1 text-xs text-muted"
                  >
                    {o.reason}
                  </motion.p>
                )}
              </div>
              {o.kill && !dead ? (
                <button
                  type="button"
                  onClick={() => kill(o.id)}
                  className="rounded-xl bg-bad-soft px-2.5 py-1 text-xs font-bold text-bad"
                >
                  ✕ Cut
                </button>
              ) : null}
              {keeper ? (
                <span className="rounded-xl bg-ok px-2.5 py-1 text-xs font-bold text-white">
                  Keep
                </span>
              ) : null}
            </motion.div>
          );
        })}
      </div>
      {allKilled ? (
        <p className="mt-3 text-sm font-semibold text-ok">
          Locked — best option remains.
        </p>
      ) : null}
    </div>
  );
}
