"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { McqSet } from "@/data/exercises";
import { saveAttemptAnswer } from "@/lib/saveAttempt";
import { useSession } from "@/lib/auth-client";
import {
  SMART_SCORE_TARGET,
  applySmartScore,
  smartScoreLabel,
  smartScoreLevel,
} from "@/lib/smartScore";

const sectionLabel: Record<string, string> = {
  verb: "Correct form of verb",
  spelling: "Correct spelling",
  vocab: "Synonym / Antonym / Meaning",
  grammar: "Grammar",
};

function shuffleIds(ids: string[]) {
  const arr = [...ids];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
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
  const { data: session } = useSession();
  const byId = useMemo(
    () => Object.fromEntries(set.questions.map((q) => [q.id, q])),
    [set.questions],
  );

  const [queue, setQueue] = useState(() =>
    shuffleIds(set.questions.map((q) => q.id)),
  );
  const [cursor, setCursor] = useState(0);
  const [smartScore, setSmartScore] = useState(initialSmartScore);
  const [lastDelta, setLastDelta] = useState<number | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [answered, setAnswered] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [saveNote, setSaveNote] = useState<string | null>(null);
  const [xpNote, setXpNote] = useState<string | null>(null);
  const [done, setDone] = useState(initialSmartScore >= SMART_SCORE_TARGET);
  const attemptIdRef = useRef<string | null>(null);

  const qId = queue[cursor % Math.max(queue.length, 1)];
  const q = byId[qId];
  const isCorrect = picked != null && picked === q?.correctId;
  const level = smartScoreLevel(smartScore);

  async function choose(optionId: string) {
    if (!q || picked || done) return;
    setPicked(optionId);

    const correct = optionId === q.correctId;
    const { next, delta } = applySmartScore(smartScore, correct);
    setSmartScore(next);
    setLastDelta(delta);
    setAnswered((n) => n + 1);
    if (correct) setCorrectCount((n) => n + 1);

    if (session?.user) {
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
            setLastDelta(
              typeof data.delta === "number" ? data.delta : delta,
            );
          }
          const xpGain = data.xp?.xpGain as number | undefined;
          const newBadges = (data.xp?.newBadges ?? []) as {
            title: string;
          }[];
          if (xpGain && xpGain > 0) {
            setXpNote(
              `+${xpGain} XP` +
                (data.unitClearedNow ? " · Unit cleared!" : "") +
                (newBadges[0] ? ` · Badge: ${newBadges[0].title}` : ""),
            );
          } else {
            setXpNote(null);
          }
          setSaveNote("Progress saved.");
        } else if (res.status === 401) {
          setSaveNote("Log in to save SmartScore.");
        } else {
          setSaveNote("Could not save SmartScore.");
        }
      } catch {
        setSaveNote("Could not save SmartScore.");
      }
    } else {
      setSaveNote("Log in to save SmartScore across sessions.");
    }

    if (next >= SMART_SCORE_TARGET) {
      setDone(true);
    }
  }

  function nextQuestion() {
    if (done) return;
    setPicked(null);
    setLastDelta(null);

    // Recycle / reshuffle when near end so session can reach target
    if (cursor + 1 >= queue.length) {
      setQueue(shuffleIds(set.questions.map((q) => q.id)));
      setCursor(0);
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
      <div className="mb-5 rounded-3xl border border-line bg-card p-4 shadow-[var(--shadow)] sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              SmartScore · Level {level}
            </p>
            <p className="mt-1 text-3xl font-bold text-ink">{smartScore}</p>
            <p className="text-sm text-muted">
              {smartScoreLabel(smartScore)} · goal {SMART_SCORE_TARGET}
            </p>
          </div>
          <div className="text-right text-sm text-muted">
            <p>
              Answered {answered}
              {correctCount ? ` · ${correctCount} correct` : ""}
            </p>
            {lastDelta != null ? (
              <p
                className={`font-semibold ${
                  lastDelta >= 0 ? "text-ok" : "text-bad"
                }`}
              >
                {lastDelta >= 0 ? `+${lastDelta}` : lastDelta}
              </p>
            ) : null}
            {xpNote ? (
              <p className="mt-1 text-[11px] font-bold text-brand">{xpNote}</p>
            ) : null}
            {saveNote ? (
              <p className="mt-1 text-[11px] font-medium">{saveNote}</p>
            ) : null}
          </div>
        </div>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-bg-deep">
          <motion.div
            className="h-full rounded-full bg-brand"
            animate={{ width: `${smartScore}%` }}
            transition={{ duration: reduce ? 0 : 0.35 }}
          />
        </div>
      </div>

      {done ? (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-brand/20 bg-brand-soft p-6"
        >
          <p
            className="text-2xl text-ink"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            Skill target reached — {smartScore}/100
          </p>
          <p className="mt-2 text-sm text-muted">
            Nice work on <strong>{skillTitle}</strong>. Keep going to push
            toward 100, or return to the unit map.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setDone(false);
                setPicked(null);
                nextQuestion();
              }}
              className="rounded-2xl bg-brand px-4 py-2.5 text-sm font-semibold text-white"
            >
              Keep practicing
            </button>
            <Link
              href={`/ixl/${unitNumber}`}
              className="rounded-2xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink"
            >
              Back to unit skills
            </Link>
            <Link
              href={learnHref}
              className="rounded-2xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink"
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
              initial={reduce ? false : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? undefined : { opacity: 0, x: -16 }}
              transition={{ duration: 0.25 }}
              className="rounded-3xl border border-line bg-card p-6 shadow-[var(--shadow)]"
            >
              <p className="text-xs font-semibold tracking-wide text-brand uppercase">
                {sectionLabel[q.section] ?? "Practice"}
              </p>
              <h2 className="mt-3 text-xl leading-snug text-ink sm:text-2xl">
                {q.prompt}
              </h2>

              <div className="mt-6 grid gap-3">
                {q.options.map((opt) => {
                  const selected = picked === opt.id;
                  const showCorrect = picked && opt.id === q.correctId;
                  const showWrong = selected && !isCorrect;

                  let styles =
                    "border-line bg-white/80 hover:border-brand/40 hover:bg-brand-soft/40";
                  if (showCorrect) styles = "border-ok bg-ok-soft";
                  if (showWrong) styles = "border-bad bg-bad-soft";

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => choose(opt.id)}
                      disabled={Boolean(picked)}
                      className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3.5 text-left transition ${styles} ${
                        picked ? "cursor-default" : "cursor-pointer"
                      }`}
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-bg-deep text-sm font-bold">
                        {opt.id}
                      </span>
                      <span className="text-[15px] leading-relaxed text-ink">
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {picked ? (
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-5 rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      isCorrect ? "bg-ok-soft text-ok" : "bg-bad-soft text-bad"
                    }`}
                  >
                    <p className="font-semibold">
                      {isCorrect
                        ? "Correct!"
                        : `Not quite — answer is ${q.correctId}.`}
                    </p>
                    <p className="mt-1 opacity-90">{q.explanation}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              disabled={!picked}
              onClick={nextQuestion}
              className="rounded-2xl bg-brand px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40"
            >
              Next question →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
