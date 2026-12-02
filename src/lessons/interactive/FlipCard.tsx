"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function FlipCard({
  front,
  back,
  onFlipped,
}: {
  front: string;
  back: string;
  onFlipped?: () => void;
}) {
  const reduce = useReducedMotion();
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        if (!flipped) onFlipped?.();
        setFlipped((v) => !v);
      }}
      className="relative h-36 w-full [perspective:1000px]"
      aria-label={flipped ? `Back: ${back}` : `Front: ${front}. Tap to flip`}
    >
      <motion.div
        className="relative h-full w-full rounded-2xl border border-line shadow-sm [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduce ? { duration: 0 } : { duration: 0.4 }}
      >
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-gradient-to-br from-brand-soft to-white px-4 text-center [backface-visibility:hidden]">
          <p
            className="text-base font-semibold text-ink"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            {front}
          </p>
        </div>
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-brand px-4 text-center text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <p className="text-sm leading-relaxed">{back}</p>
        </div>
      </motion.div>
    </button>
  );
}
