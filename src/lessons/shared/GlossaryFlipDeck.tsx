"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { GlossaryFlipCard } from "@/lessons/glossaryCards";

export function GlossaryFlipDeck({ cards }: { cards: GlossaryFlipCard[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const total = cards.length;
  const card = cards[index];

  if (!card || total === 0) {
    return <p className="text-sm text-muted">No glossary cards for this unit yet.</p>;
  }

  function go(next: number) {
    setFlipped(false);
    setIndex(((next % total) + total) % total);
  }

  return (
    <div className="space-y-4" aria-label="Glossary flip cards">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-muted">
          Warm-up · {index + 1} / {total}
        </p>
        <p className="text-xs text-muted">Tap the card to flip</p>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((v) => !v)}
        className="relative mx-auto block h-52 w-full max-w-lg [perspective:1200px]"
        aria-label={
          flipped
            ? `${card.word}: ${card.meaning}. Trap: ${card.trap}. Tap to flip back`
            : `${card.word}. Tap to flip`
        }
      >
        <motion.div
          className="relative h-full w-full rounded-[1.5rem] border border-line shadow-[var(--shadow)] [transform-style:preserve-3d]"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={reduce ? { duration: 0 } : { duration: 0.4 }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-brand-soft to-white px-6 text-center [backface-visibility:hidden]">
            <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Word</p>
            <p
              className="mt-2 text-3xl font-bold text-ink sm:text-4xl"
              style={{ fontFamily: "var(--font-fraunces), serif" }}
            >
              {card.word}
            </p>
            <p className="mt-4 text-xs text-muted">Tap for meaning</p>
          </div>
          <div className="absolute inset-0 flex flex-col justify-center rounded-[1.5rem] bg-brand px-6 py-5 text-left text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <p className="text-[11px] font-bold uppercase tracking-wide text-white/70">Meaning</p>
            <p className="mt-2 text-base font-semibold leading-relaxed sm:text-lg">
              {card.meaning}
            </p>
            <p className="mt-4 rounded-xl bg-white/15 px-3 py-2 text-sm leading-relaxed text-white/95">
              <span className="font-bold">Trap:</span> {card.trap}
            </p>
          </div>
        </motion.div>
      </button>

      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => go(index - 1)}
          className="rounded-2xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink"
        >
          ← Prev
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          className="rounded-2xl bg-brand px-4 py-2.5 text-sm font-semibold text-white"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
