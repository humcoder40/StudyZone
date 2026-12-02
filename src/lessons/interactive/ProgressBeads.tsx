"use client";

import { motion, useReducedMotion } from "framer-motion";

export function ProgressBeads({
  total,
  current,
}: {
  total: number;
  current: number;
}) {
  const reduce = useReducedMotion();
  return (
    <div className="flex items-center gap-2" aria-label={`Step ${current + 1} of ${total}`}>
      {Array.from({ length: total }).map((_, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <motion.span
            key={i}
            className={`h-2.5 rounded-full ${
              done || active ? "bg-brand" : "bg-bg-deep"
            }`}
            animate={{
              width: active ? 28 : 10,
              opacity: done || active ? 1 : 0.45,
            }}
            transition={
              reduce
                ? { duration: 0 }
                : { type: "spring", stiffness: 320, damping: 26 }
            }
          />
        );
      })}
    </div>
  );
}
