"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { AuthBar } from "@/components/AuthBar";

export default function HomePage() {
  const reduce = useReducedMotion();

  return (
    <main className="relative flex min-h-[100dvh] flex-1 flex-col overflow-hidden">
      {/* Atmosphere — not flat */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(900px 500px at 15% 10%, rgba(15,107,76,0.22), transparent 60%), radial-gradient(700px 420px at 90% 20%, rgba(232,160,23,0.18), transparent 55%), linear-gradient(165deg, #f7fbf8 0%, #e8f3ec 45%, #dff0e6 100%)",
        }}
      />
      <svg
        className="pointer-events-none absolute -right-8 top-24 h-[420px] w-[420px] opacity-40 sm:right-8"
        viewBox="0 0 400 400"
        aria-hidden
      >
        <circle cx="200" cy="200" r="160" fill="none" stroke="#0f6b4c" strokeWidth="1.5" opacity="0.25" />
        <circle cx="200" cy="200" r="110" fill="none" stroke="#e8a017" strokeWidth="1.5" opacity="0.35" />
        <path
          d="M200 40 L230 160 L360 160 L250 230 L290 350 L200 280 L110 350 L150 230 L40 160 L170 160 Z"
          fill="#0f6b4c"
          opacity="0.08"
        />
      </svg>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 py-8 sm:px-8 sm:py-10">
        <div className="mb-8 flex justify-end">
          <AuthBar />
        </div>

        <div className="flex flex-1 flex-col justify-center pb-16 pt-4 sm:pb-24">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <p
              className="text-4xl font-semibold tracking-tight text-brand sm:text-6xl"
              style={{ fontFamily: "var(--font-fraunces), serif" }}
            >
              StudyZone
            </p>
            <h1
              className="mt-4 text-2xl leading-snug text-ink sm:text-4xl"
              style={{ fontFamily: "var(--font-fraunces), serif" }}
            >
              Class 10 English that teaches back.
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              Learn each chapter with clear diagrams, SmartScore practice, and
              short answers you can check with AI — all from your PTB textbook.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.div
                whileHover={reduce ? undefined : { y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
              >
                <Link
                  href="/path"
                  className="inline-flex items-center rounded-2xl bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow)]"
                >
                  Open English path →
                </Link>
              </motion.div>
              <p className="text-sm text-muted">10 units · book exercises</p>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-14 grid max-w-3xl gap-3 sm:grid-cols-3"
          >
            {[
              { k: "Learn", v: "Scene + diagram before you drill" },
              { k: "Practice", v: "MCQs with SmartScore to 80" },
              { k: "Write", v: "Short answers · model · feedback" },
            ].map((item) => (
              <div
                key={item.k}
                className="rounded-2xl border border-line/80 bg-white/70 px-4 py-3 backdrop-blur-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                  {item.k}
                </p>
                <p className="mt-1 text-sm leading-snug text-ink/85">{item.v}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </main>
  );
}
