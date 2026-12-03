"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { McqOption, McqQuestion, McqSet } from "@/data/exercises";
import { saveAttemptAnswer } from "@/lib/saveAttempt";
import { useSession } from "@/lib/auth-client";
import {
  ArrowRightIcon,
  BoltIcon,
  CheckIcon,
  CloseIcon,
  FlameIcon,
  TrophyIcon,
} from "@/components/Icons";
import { PulseRing, SPRING_POP } from "@/components/Motion";
import { refreshPlayerHud } from "@/components/PlayerHud";
import {
  SMART_SCORE_TARGET,
  applySmartScore,
  smartScoreLabel,
  smartScoreLevel,
} from "@/lib/smartScore";

const sectionLabel: Record<string, string> = {
  vocab: "Reading",
  spelling: "Glossary",
  grammar: "Language",
  figures: "Figures of speech",
  ough: "–ough words",
  hyphens: "Hyphens",
  verb: "Verb forms",
};

const OPTION_IDS: McqOption["id"][] = ["A", "B", "C", "D"];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}

/** Fresh A–D order each session; correct answer follows the text. */
function shuffleQuestionOptions(q: McqQuestion): McqQuestion {
  const correctText =
    q.options.find((o) => o.id === q.correctId)?.text ?? q.options[0]?.text;
  const texts = shuffleArray(q.options.map((o) => o.text));
  const options: McqOption[] = texts.map((text, i) => ({
    id: OPTION_IDS[i]!,
    text,
  }));
  const correctId =
    options.find((o) => o.text === correctText)?.id ?? options[0]!.id;
  return { ...q, options, correctId };
}

function buildSessionDeck(questions: McqQuestion[]) {
  const deck = questions.map(shuffleQuestionOptions);
  return {
    deck,
    queue: shuffleArray(deck.map((q) => q.id)),
  };
}

/* ------------------------------------------------------------------ */
/* Celebration bits (transform + opacity only)                         */
/* ------------------------------------------------------------------ */

const BURST_COLORS = ["#e8a017", "#0f6b4c", "#ffd36b", "#2aa37a", "#fcf8ee"];

/** Confetti pop from the centre of its (relative) parent. */
function Burst({ count = 14, spread = 90 }: { count?: number; spread?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <span
      className="pointer-events-none absolute left-1/2 top-1/2 z-20 block h-0 w-0"
      aria-hidden
    >
      {Array.from({ length: count }, (_, i) => {
        // Deterministic fan so render stays pure.
        const angle = (i / count) * Math.PI * 2 + (i % 2) * 0.35;
        const dist = spread * (0.6 + ((i * 37) % 50) / 100);
        return (
          <motion.span
            key={i}
            className={`absolute block ${i % 3 === 0 ? "h-2.5 w-1.5 rounded-sm" : "h-2 w-2 rounded-full"}`}
            style={{ backgroundColor: BURST_COLORS[i % BURST_COLORS.length] }}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
            animate={{
              x: Math.cos(angle) * dist,
              y: Math.sin(angle) * dist - 12,
              scale: [0, 1.15, 0.7],
              opacity: [1, 1, 0],
              rotate: (i % 2 ? 1 : -1) * 160,
            }}
            transition={{ duration: 0.75, ease: "easeOut" }}
          />
        );
      })}
    </span>
  );
}

export function SkillPractice({
  set,
  unitId,
  unitNumber,
  skillKey,
  skillTitle,
  initialSmartScore = 0,
  learnHref,
}: {
  set: McqSet;
  unitId: string;
  unitNumber: number;
  skillKey: string;
  skillTitle: string;
  initialSmartScore?: number;
  learnHref: string;
}) {
  const reduce = useReducedMotion();
  const { data: session, isPending: sessionPending } = useSession();
  const loginHref = `/login?next=${encodeURIComponent(`/path/${unitNumber}/${skillKey}/practice`)}`;

  // SSR uses bank order; client remaps options + question order after mount.
  const [deck, setDeck] = useState(() => set.questions);
  const [queue, setQueue] = useState(() => set.questions.map((q) => q.id));
  const [cursor, setCursor] = useState(0);
  const [smartScore, setSmartScore] = useState(initialSmartScore);
  const [lastDelta, setLastDelta] = useState<number | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [answered, setAnswered] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [saveNote, setSaveNote] = useState<string | null>(null);
  const [xpToast, setXpToast] = useState<{ id: number; text: string } | null>(
    null,
  );
  const [done, setDone] = useState(initialSmartScore >= SMART_SCORE_TARGET);
  const attemptIdRef = useRef<string | null>(null);
  const toastIdRef = useRef(0);
  const shuffledRef = useRef(false);
  const syncedRef = useRef(false);

  const byId = useMemo(
    () => Object.fromEntries(deck.map((q) => [q.id, q])),
    [deck],
  );

  useEffect(() => {
    if (shuffledRef.current) return;
    shuffledRef.current = true;
    const next = buildSessionDeck(set.questions);
    setDeck(next.deck);
    setQueue(next.queue);
    setCursor(0);
    setPicked(null);
  }, [set.questions]);

  // When session appears (or on mount while logged in), pull DB Skill score.
  useEffect(() => {
    if (sessionPending || !session?.user) return;
    if (syncedRef.current && initialSmartScore > 0) return;
    syncedRef.current = true;
    let cancelled = false;
    const qs = new URLSearchParams({ unitId, skillKey });
    fetch(`/api/skills/progress?${qs}`)
      .then(async (res) => {
        if (!res.ok) return null;
        return res.json();
      })
      .then((data) => {
        if (cancelled || !data || typeof data.smartScore !== "number") return;
        setSmartScore((prev) => Math.max(prev, data.smartScore));
        if (data.smartScore >= SMART_SCORE_TARGET) setDone(true);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [sessionPending, session?.user, unitId, skillKey, initialSmartScore]);

  // XP toast clears itself.
  useEffect(() => {
    if (!xpToast) return;
    const t = window.setTimeout(() => setXpToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [xpToast]);

  const qId = queue[cursor % Math.max(queue.length, 1)];
  const q = byId[qId];
  const isCorrect = picked != null && picked === q?.correctId;
  const level = smartScoreLevel(smartScore);
  const atTarget = smartScore >= SMART_SCORE_TARGET;

  function reshuffleSession() {
    const next = buildSessionDeck(set.questions);
    setDeck(next.deck);
    setQueue(next.queue);
    setCursor(0);
    setPicked(null);
    setLastDelta(null);
  }

  async function choose(optionId: string) {
    if (!q || picked || done) return;
    setPicked(optionId);

    const correct = optionId === q.correctId;
    const { next, delta } = applySmartScore(smartScore, correct);
    setSmartScore(next);
    setLastDelta(delta);
    setAnswered((n) => n + 1);
    if (correct) setCorrectCount((n) => n + 1);
    setCombo((n) => (correct ? n + 1 : 0));

    // Always try cookie-backed save — don't wait on useSession (was dropping answers).
    const saved = await saveAttemptAnswer({
      questionId: q.id,
      attemptId: attemptIdRef.current,
      response: { selectedId: optionId },
      isCorrect: correct,
      score: correct ? 1 : 0,
      maxScore: 1,
      feedback: q.explanation,
    });
    if (saved) attemptIdRef.current = saved.attemptId;

    try {
      const res = await fetch("/api/skills/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ unitId, skillKey, correct }),
      });
      if (res.ok) {
        const data = await res.json();
        if (typeof data.smartScore === "number") {
          setSmartScore(data.smartScore);
          setLastDelta(typeof data.delta === "number" ? data.delta : delta);
        }
        const xpGain = data.xp?.xpGain as number | undefined;
        const newBadges = (data.xp?.newBadges ?? []) as { title: string }[];
        if (xpGain && xpGain > 0) {
          setXpToast({
            id: (toastIdRef.current += 1),
            text:
              `+${xpGain} XP` +
              (data.unitClearedNow ? " · Unit cleared!" : "") +
              (newBadges[0] ? ` · Badge: ${newBadges[0].title}` : ""),
          });
          refreshPlayerHud();
        } else {
          setXpToast(null);
        }
        setSaveNote("Progress saved.");
      } else if (res.status === 401) {
        if (!sessionPending) {
          setSaveNote("Log in to save Skill score.");
        }
      } else {
        setSaveNote("Could not save Skill score.");
      }
    } catch {
      setSaveNote("Could not save Skill score.");
    }

    if (next >= SMART_SCORE_TARGET) {
      setDone(true);
    }
  }

  function nextQuestion() {
    if (done) return;
    setPicked(null);
    setLastDelta(null);

    // Recycle with fresh option order when the deck ends
    if (cursor + 1 >= queue.length) {
      reshuffleSession();
    } else {
      setCursor((c) => c + 1);
    }
  }

  if (!q) {
    return (
      <p className="text-sm text-muted">No questions available for this skill.</p>
    );
  }

  return (
    <div>
      {/* Skill score meter */}
      <div className="sz-surface rounded-[1.5rem] p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="sz-eyebrow text-muted">Skill score · Level {level}</p>
            <div className="mt-1 flex items-center gap-2.5">
              <motion.p
                key={smartScore}
                initial={reduce ? false : { scale: 1.3 }}
                animate={{ scale: 1 }}
                transition={SPRING_POP}
                className={`origin-left font-display text-5xl font-semibold leading-none ${
                  atTarget ? "text-accent-deep" : "text-ink"
                }`}
              >
                {smartScore}
              </motion.p>
              <AnimatePresence mode="popLayout">
                {lastDelta != null ? (
                  <motion.span
                    key={`delta-${answered}`}
                    initial={{ opacity: 0, y: 10, scale: 0.7 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={SPRING_POP}
                    className={`rounded-full px-2.5 py-1 text-sm font-extrabold ${
                      lastDelta >= 0 ? "bg-ok-soft text-ok" : "bg-bad-soft text-bad"
                    }`}
                  >
                    {lastDelta >= 0 ? `+${lastDelta}` : lastDelta}
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </div>
            <p className="mt-1 text-sm text-muted">
              {smartScoreLabel(smartScore)} · goal {SMART_SCORE_TARGET}
            </p>
          </div>

          <div className="flex flex-col items-end gap-1.5 text-right text-sm text-muted">
            <AnimatePresence>
              {combo >= 2 ? (
                <motion.span
                  key={`combo-${combo}`}
                  initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={SPRING_POP}
                  className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-xs font-extrabold text-ink shadow-[0_2px_0_var(--accent-deep)]"
                >
                  <FlameIcon size={13} fill="currentColor" />
                  {combo} in a row
                </motion.span>
              ) : null}
            </AnimatePresence>
            <p className="text-xs font-semibold">
              Answered {answered}
              {correctCount ? ` · ${correctCount} correct` : ""}
            </p>
            {saveNote ? (
              <p className="text-[11px] font-medium">
                {saveNote.includes("Log in") ? (
                  <>
                    <Link href={loginHref} className="font-bold text-brand underline">
                      Log in
                    </Link>{" "}
                    to save Skill score.
                  </>
                ) : (
                  saveNote
                )}
              </p>
            ) : null}
          </div>
        </div>

        <div className="relative mt-4 pb-4">
          <div className="h-3.5 overflow-hidden rounded-full bg-bg-deep shadow-[inset_0_1px_2px_rgba(21,36,28,0.15)]">
            <motion.div
              className={`h-full origin-left rounded-full ${
                atTarget
                  ? "bg-gradient-to-r from-brand via-[#2aa37a] to-accent"
                  : "bg-gradient-to-r from-brand to-[#2aa37a]"
              }`}
              initial={false}
              animate={{ scaleX: smartScore / 100 }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
            />
          </div>
          {/* Goal marker */}
          <div
            className="pointer-events-none absolute top-0 flex -translate-x-1/2 flex-col items-center"
            style={{ left: `${SMART_SCORE_TARGET}%` }}
            aria-hidden
          >
            <span className="h-3.5 w-0.5 bg-ink/50" />
            <span
              className={`mt-0.5 text-[10px] font-extrabold ${atTarget ? "text-accent-deep" : "text-muted"}`}
            >
              {SMART_SCORE_TARGET}
            </span>
          </div>
        </div>
      </div>

      {done ? (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={SPRING_POP}
          className="glass-night relative mt-4 overflow-hidden rounded-[1.75rem] p-6 text-center sm:p-8"
        >
          <div className="relative mx-auto h-20 w-20">
            <Burst count={22} spread={150} />
            <PulseRing className="rounded-full border-2 border-accent" />
            <motion.div
              initial={reduce ? false : { scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 12, delay: 0.1 }}
              className="relative flex h-20 w-20 items-center justify-center rounded-full bg-accent text-ink shadow-[0_5px_0_var(--accent-deep)]"
            >
              <TrophyIcon size={34} />
            </motion.div>
          </div>
          <p className="sz-eyebrow mt-4 text-accent">Skill target reached</p>
          <p className="mt-1 font-display text-5xl font-semibold leading-none">
            {smartScore}
            <span className="text-2xl text-night-muted">/100</span>
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm text-night-muted">
            Nice work on <strong className="text-night-ink">{skillTitle}</strong>.
            Keep going to push toward 100, or return to the unit map.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setDone(false);
                reshuffleSession();
              }}
              className="sz-btn sz-btn-gold"
            >
              Keep practicing
            </button>
            <Link
              href={`/path/${unitNumber}`}
              className="sz-btn bg-white/10 text-night-ink ring-1 ring-night-line hover:bg-white/20"
            >
              Back to unit skills
            </Link>
            <Link
              href={learnHref}
              className="sz-btn bg-white/10 text-night-ink ring-1 ring-night-line hover:bg-white/20"
            >
              Review Learn
            </Link>
          </div>
        </motion.div>
      ) : (
        <>
          <AnimatePresence mode="wait">
            <motion.div
              key={q.id + String(cursor)}
              initial={reduce ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? undefined : { opacity: 0, x: -24 }}
              transition={{ duration: 0.22 }}
              className="sz-surface mt-4 rounded-[1.5rem] p-4 sm:p-6"
            >
              <p className="sz-eyebrow text-brand">
                {sectionLabel[q.section] ?? "Practice"}
              </p>
              <h2 className="mt-2 text-xl font-semibold leading-snug text-ink sm:text-2xl">
                {q.prompt}
              </h2>

              <div className="mt-5 grid gap-2.5">
                {q.options.map((opt, i) => {
                  const selected = picked === opt.id;
                  const showCorrect = Boolean(picked) && opt.id === q.correctId;
                  const showWrong = selected && !isCorrect;
                  const dimmed = Boolean(picked) && !showCorrect && !showWrong;

                  let styles =
                    "border-line bg-paper shadow-[0_3px_0_rgba(21,36,28,0.1)] hover:border-brand/50 hover:bg-brand-soft/50";
                  if (showCorrect)
                    styles = "border-ok bg-ok-soft shadow-[0_3px_0_var(--ok)]";
                  if (showWrong)
                    styles = "border-bad bg-bad-soft shadow-[0_3px_0_var(--bad)]";
                  if (dimmed) styles = "border-line bg-paper";

                  return (
                    <motion.button
                      key={opt.id}
                      type="button"
                      onClick={() => choose(opt.id)}
                      disabled={Boolean(picked)}
                      initial={reduce ? false : { opacity: 0, y: 10 }}
                      animate={
                        showWrong && !reduce
                          ? { opacity: 1, y: 0, x: [0, -10, 10, -7, 7, -3, 0] }
                          : showCorrect && !reduce
                            ? { opacity: 1, y: 0, scale: [1, 1.04, 1] }
                            : { opacity: dimmed ? 0.5 : 1, y: 0 }
                      }
                      transition={
                        picked
                          ? { duration: 0.45 }
                          : { duration: 0.25, delay: reduce ? 0 : 0.05 * i }
                      }
                      whileHover={picked || reduce ? undefined : { x: 5 }}
                      whileTap={picked || reduce ? undefined : { scale: 0.98 }}
                      className={`relative flex min-h-[4rem] w-full items-center gap-3 rounded-2xl border-[1.5px] px-3.5 py-3 text-left transition-colors ${styles} ${
                        picked ? "cursor-default" : "cursor-pointer"
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${
                          showCorrect
                            ? "bg-ok text-white"
                            : showWrong
                              ? "bg-bad text-white"
                              : "bg-bg-deep text-ink"
                        }`}
                      >
                        {showCorrect ? (
                          <CheckIcon size={16} strokeWidth={3} />
                        ) : showWrong ? (
                          <CloseIcon size={16} strokeWidth={3} />
                        ) : (
                          opt.id
                        )}
                      </span>
                      <span className="text-[15px] leading-relaxed text-ink">
                        {opt.text}
                      </span>
                      {showCorrect && isCorrect ? <Burst /> : null}
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence>
                {picked ? (
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ ...SPRING_POP, delay: reduce ? 0 : 0.15 }}
                    className={`mt-4 overflow-hidden rounded-2xl text-sm leading-relaxed ${
                      isCorrect
                        ? "border border-ok/30 bg-ok-soft text-ink"
                        : "border border-bad/30 bg-bad-soft/80 text-ink"
                    }`}
                  >
                    <div
                      className={`flex items-center gap-2 border-b px-4 py-2.5 ${
                        isCorrect ? "border-ok/15" : "border-bad/15"
                      }`}
                    >
                      <motion.span
                        initial={reduce ? false : { scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 500, damping: 14, delay: 0.25 }}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white ${
                          isCorrect ? "bg-ok" : "bg-bad"
                        }`}
                      >
                        {isCorrect ? (
                          <CheckIcon size={11} strokeWidth={3.5} />
                        ) : null}
                        {isCorrect ? "Got it" : "Review"}
                      </motion.span>
                      <span className="text-[11px] font-semibold text-muted">
                        {sectionLabel[q.section] ?? "Concept"}
                      </span>
                    </div>
                    <div className="space-y-3 px-4 py-3.5">
                      <p
                        className={`font-bold ${
                          isCorrect ? "text-ok" : "text-bad"
                        }`}
                      >
                        {isCorrect
                          ? combo >= 3
                            ? `On fire — ${combo} in a row.`
                            : "Nice — that’s right."
                          : `Not quite — the correct answer is ${q.correctId}.`}
                      </p>

                      <div className="rounded-xl border border-ok/30 bg-white/80 px-3 py-2.5">
                        <p className="text-[10px] font-bold uppercase tracking-wide text-ok">
                          Correct · {q.correctId}
                        </p>
                        <p className="mt-1 text-[15px] font-semibold text-ink">
                          {q.options.find((o) => o.id === q.correctId)?.text}
                        </p>
                      </div>

                      {!isCorrect && picked ? (
                        <div className="rounded-xl border border-bad/25 bg-white/70 px-3 py-2.5">
                          <p className="text-[10px] font-bold uppercase tracking-wide text-bad">
                            Your pick · {picked}
                          </p>
                          <p className="mt-1 text-[15px] text-ink/85">
                            {q.options.find((o) => o.id === picked)?.text}
                          </p>
                        </div>
                      ) : null}

                      <div className="rounded-xl bg-white/90 px-3 py-3">
                        <p className="text-[10px] font-bold uppercase tracking-wide text-brand">
                          Why this is right
                        </p>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-ink/90">
                          {q.explanation}
                        </p>
                      </div>

                      <Link
                        href={learnHref}
                        className="inline-flex text-xs font-semibold text-brand hover:underline"
                      >
                        Review this idea on Learn →
                      </Link>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              disabled={!picked}
              onClick={nextQuestion}
              className="sz-btn sz-btn-primary relative px-6 py-3"
            >
              {picked ? (
                <PulseRing
                  className="rounded-2xl border-2 border-brand"
                  scale={1.12}
                />
              ) : null}
              Next question
              <ArrowRightIcon size={16} />
            </button>
          </div>
        </>
      )}

      {/* XP toast — Glass Night */}
      <AnimatePresence>
        {xpToast ? (
          <motion.div
            key={xpToast.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 30, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.95 }}
            transition={SPRING_POP}
            className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
          >
            <span className="glass-night inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-extrabold">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-ink">
                <BoltIcon size={13} fill="currentColor" />
              </span>
              {xpToast.text}
            </span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
