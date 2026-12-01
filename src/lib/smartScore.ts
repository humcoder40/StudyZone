/** IXL-inspired SmartScore (0–100). Target mastery = 80. */

export const SMART_SCORE_TARGET = 80;
export const SMART_SCORE_MASTER = 100;

export function smartScoreLevel(score: number): 1 | 2 | 3 | 4 {
  if (score >= 90) return 4;
  if (score >= SMART_SCORE_TARGET) return 3;
  if (score >= 40) return 2;
  return 1;
}

export function smartScoreLabel(score: number): string {
  if (score >= SMART_SCORE_MASTER) return "Mastered";
  if (score >= SMART_SCORE_TARGET) return "Proficient";
  if (score >= 40) return "Building";
  return "Getting started";
}

/**
 * Correct answers gain more when the score is low, less near 100.
 * Wrong answers lose more when the score is high.
 */
export function applySmartScore(
  current: number,
  correct: boolean,
): { next: number; delta: number } {
  const score = Math.max(0, Math.min(100, Math.round(current)));

  if (correct) {
    const room = 100 - score;
    const delta = Math.max(1, Math.round(room * 0.18));
    const next = Math.min(100, score + delta);
    return { next, delta: next - score };
  }

  const delta = -Math.max(3, Math.round(score * 0.14));
  const next = Math.max(0, score + delta);
  return { next, delta: next - score };
}

/** Treat open/AI grades as correct when they clear 70% of max. */
export function isOpenAnswerPass(score: number, maxScore: number): boolean {
  if (maxScore <= 0) return false;
  return score / maxScore >= 0.7;
}
