"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { saveAttemptAnswer } from "@/lib/saveAttempt";

type GradeResult = {
  score: number;
  maxScore: number;
  feedback: string;
  strengths?: string;
  missing?: string;
  spellingMistakes?: Array<{ wrong: string; correct: string }>;
  mechanicsMistakes?: Array<{
    type: string;
    issue: string;
    fix: string;
    example: string;
  }>;
  modelUsed?: string;
};

export function AiAnswerPanel({
  kind,
  questionId,
  prompt,
  modelAnswer,
  chapterHint,
  sourceText,
  urduSource,
  urduAnswer,
  index,
}: {
  kind: "short" | "translation" | "pairs";
  /** 1-based position in the list — shown as a numbered tab. */
  index?: number;
  /** Neon question id — required to persist attempts */
  questionId?: string;
  prompt: string;
  modelAnswer: string;
  chapterHint?: string;
  sourceText?: string;
  urduSource?: boolean;
  urduAnswer?: boolean;
}) {
  const reduce = useReducedMotion();
  const [answer, setAnswer] = useState("");
  const [showModel, setShowModel] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GradeResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function checkWithAi() {
    if (!answer.trim()) {
      setError("Write your answer first.");
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          prompt,
          studentAnswer: answer,
          modelAnswer,
          sourceText,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg =
          typeof data.error === "string"
            ? data.error
            : data.error?.message || "Grading failed";
        throw new Error(msg);
      }
      const grade = data as GradeResult;
      setResult(grade);

      if (questionId) {
        const response =
          kind === "pairs"
            ? {
                // student typed both sentences in one box for now
                text: answer,
              }
            : { text: answer };
        await saveAttemptAnswer({
          questionId,
          response,
          isCorrect: null,
          score: grade.score,
          maxScore: grade.maxScore,
          feedback: grade.feedback,
          gradeRaw: grade,
        });
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not check with AI");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="sz-surface rounded-[1.5rem] p-4 sm:p-5">
      <div className="flex items-start gap-3">
        {index != null ? (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand text-sm font-extrabold text-white">
            {index}
          </span>
        ) : null}
        <h3 className="min-w-0 flex-1 text-lg font-semibold leading-snug text-ink sm:text-xl">
          {prompt}
        </h3>
      </div>
      {chapterHint && (
        <p className="mt-2 text-xs text-muted">Hint: {chapterHint}</p>
      )}
      {sourceText && (
        <div
          className={`mt-4 rounded-2xl bg-bg-deep/80 px-4 py-3 text-sm leading-relaxed text-ink ${
            urduSource ? "urdu text-base" : ""
          }`}
        >
          {sourceText}
        </div>
      )}

      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        rows={5}
        placeholder="Type your answer here…"
        className={`sz-input mt-4 resize-y leading-relaxed placeholder:text-muted/70 ${
          urduAnswer ? "urdu text-base" : ""
        }`}
      />

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setShowModel((v) => !v)}
          className="sz-btn sz-btn-ghost"
        >
          {showModel ? "Hide model answer" : "Show model answer"}
        </button>
        <button
          type="button"
          onClick={checkWithAi}
          disabled={loading}
          className="sz-btn sz-btn-primary"
        >
          {loading ? "Checking…" : "Get feedback"}
        </button>
      </div>

      {error && (
        <p className="mt-3 text-sm font-medium text-bad">{error}</p>
      )}

      {showModel && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-2xl bg-accent-soft px-4 py-3"
        >
          <p className="text-xs font-semibold tracking-wide text-ink/70 uppercase">
            Model answer
          </p>
          <p
            className={`mt-2 text-sm leading-relaxed text-ink ${
              /[\u0600-\u06FF]/.test(modelAnswer) ? "urdu text-base" : ""
            }`}
          >
            {modelAnswer}
          </p>
        </motion.div>
      )}

      {result && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-2xl bg-brand-soft px-4 py-3"
        >
          <p className="flex items-center gap-2 text-sm font-bold text-brand">
            <motion.span
              initial={reduce ? false : { scale: 0.4, rotate: -12 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 14 }}
              className="inline-flex min-w-[3.25rem] justify-center rounded-xl bg-brand px-2.5 py-1 font-display text-lg leading-none text-white"
            >
              {result.score}/{result.maxScore}
            </motion.span>
            AI score
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink">{result.feedback}</p>
          {result.strengths && (
            <p className="mt-2 text-sm text-ink/80">
              <strong>Good:</strong> {result.strengths}
            </p>
          )}
          {result.missing && (
            <p className="mt-1 text-sm text-ink/80">
              <strong>Improve:</strong> {result.missing}
            </p>
          )}
          {result.spellingMistakes && result.spellingMistakes.length > 0 ? (
            <div className="mt-3 rounded-xl bg-bad-soft px-3 py-2">
              <p className="text-xs font-semibold tracking-wide text-bad uppercase">
                Spelling to fix
              </p>
              <ul className="mt-1 space-y-1 text-sm text-ink">
                {result.spellingMistakes.map((m, i) => (
                  <li key={`${m.wrong}-${i}`}>
                    <span className="line-through opacity-70">{m.wrong}</span>
                    {m.correct ? (
                      <>
                        {" → "}
                        <strong>{m.correct}</strong>
                      </>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="mt-3 text-sm font-medium text-ok">
              Spelling looks clean.
            </p>
          )}

          {result.mechanicsMistakes && result.mechanicsMistakes.length > 0 ? (
            <div className="mt-3 rounded-xl bg-accent-soft px-3 py-2">
              <p className="text-xs font-semibold tracking-wide text-ink/70 uppercase">
                Punctuation & capitals
              </p>
              <ul className="mt-1 space-y-2 text-sm text-ink">
                {result.mechanicsMistakes.map((m, i) => (
                  <li key={`${m.type}-${i}`}>
                    <span className="font-semibold capitalize">
                      {(m.type || "issue").replaceAll("_", " ")}:
                    </span>{" "}
                    {m.issue}
                    {m.fix ? (
                      <span className="block text-ink/80">Fix: {m.fix}</span>
                    ) : null}
                    {m.example ? (
                      <span className="block text-muted">e.g. {m.example}</span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="mt-2 text-sm font-medium text-ok">
              Punctuation & capital letters look fine.
            </p>
          )}
        </motion.div>
      )}
    </div>
  );
}
