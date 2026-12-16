"use client";

type Props = {
  onSelectMcq?: () => void;
  onSelectExam?: () => void;
  onSelectTraining?: () => void;
  onSelectChallenge?: () => void;
  onSelectKimatsu?: () => void;
  onSelectParticles?: () => void;
  particlesQuestionCount?: number;
  onSelectPart2?: () => void;
  part2QuestionCount?: number;
  onSelectB2L45?: () => void;
  b2l45QuestionCount?: number;
  onSelectB2L46?: () => void;
  b2l46QuestionCount?: number;
  onSelectKeigo?: () => void;
  keigoQuestionCount?: number;
  mcqQuestionCount?: number;
  examBlankCount?: number;
  examSectionCount?: number;
  trainingQuestionCount?: number;
  trainingSectionCount?: number;
  challengeQuestionCount?: number;
  challengeSectionCount?: number;
  kimatsuQuestionCount?: number;
  kimatsuSectionCount?: number;
};

/**
 * Shown when the sidebar's "Test yourself" entry is clicked. Which
 * tiles appear depends entirely on which `onSelect*` handlers the
 * active module passes in — the MCQ grammar quiz and N5 mock exam for
 * L1–L3, the L4–L5 training and challenge quizzes for L4–L5. Picking
 * one hands off to that quiz's own pre-quiz screen.
 */
export default function QuizChooser({
  onSelectMcq,
  onSelectExam,
  onSelectTraining,
  onSelectChallenge,
  mcqQuestionCount,
  examBlankCount,
  examSectionCount,
  trainingQuestionCount,
  trainingSectionCount,
  challengeQuestionCount,
  challengeSectionCount,
  onSelectKimatsu,
  kimatsuQuestionCount,
  kimatsuSectionCount,
  onSelectParticles,
  particlesQuestionCount,
  onSelectPart2,
  part2QuestionCount,
  onSelectB2L45,
  b2l45QuestionCount,
  onSelectB2L46,
  b2l46QuestionCount,
  onSelectKeigo,
  keigoQuestionCount,
}: Props) {
  const visibleCount = [
    onSelectParticles,
    onSelectPart2,
    onSelectB2L45,
    onSelectB2L46,
    onSelectKeigo,
    onSelectMcq,
    onSelectExam,
    onSelectTraining,
    onSelectChallenge,
    onSelectKimatsu,
  ].filter(Boolean).length;
  const containerWidth =
    visibleCount >= 4
      ? "max-w-5xl"
      : visibleCount === 3
        ? "max-w-3xl"
        : visibleCount === 2
          ? "max-w-2xl"
          : "max-w-md";
  const gridCols =
    visibleCount >= 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : visibleCount === 3
        ? "sm:grid-cols-3"
        : visibleCount === 2
          ? "sm:grid-cols-2"
          : "";
  const subtitle =
    visibleCount >= 3
      ? "A few ways to practice the grammar notions — pick one to start."
      : visibleCount === 2
        ? "Two ways to practice the grammar notions — pick one to start."
        : "Practice this module's grammar notions.";

  return (
    <div className={`mx-auto ${containerWidth}`}>
      <div className="text-center">
        <h2 className="text-2xl font-bold tracking-tight text-ink">
          Test yourself
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">{subtitle}</p>
      </div>

      <div className={`mt-8 grid gap-4 ${gridCols}`}>
        {onSelectParticles && (
          <button
            type="button"
            onClick={onSelectParticles}
            className="card-tile group flex flex-col items-start text-left"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-100">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 text-accent-700"
                aria-hidden
              >
                <path
                  d="M4 19.5V6a2 2 0 012-2h9l5 5v10.5a2 2 0 01-2 2H6a2 2 0 01-2-2z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 13h6M9 16.5h4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h3 className="jp mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-accent-700">
              1-2課 助詞
            </h3>
            <h3 className="text-lg font-bold text-ink">Particles</h3>
            <p className="mt-1.5 text-sm text-muted">
              Fill in the missing particle: に, を, で, が, も…
            </p>
            <div className="mt-5 flex w-full items-center justify-between border-t border-border pt-4 text-xs">
              <span className="font-medium text-muted">
                {particlesQuestionCount} questions
              </span>
              <span className="font-semibold text-primary transition group-hover:translate-x-0.5">
                Start →
              </span>
            </div>
          </button>
        )}

        {onSelectPart2 && (
          <button
            type="button"
            onClick={onSelectPart2}
            className="card-tile group flex flex-col items-start text-left"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-100">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 text-accent-700"
                aria-hidden
              >
                <path
                  d="M4 19.5V6a2 2 0 012-2h9l5 5v10.5a2 2 0 01-2 2H6a2 2 0 01-2-2z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 13h6M9 16.5h4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h3 className="jp mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-accent-700">
              文法12–26 まとめ
            </h3>
            <h3 className="text-lg font-bold text-ink">Grammar 12–26 review</h3>
            <p className="mt-1.5 text-sm text-muted">
              Fill in the blank: 中, ば・と・ても, やすい・すぎる, ところ, よう・みたい…
            </p>
            <div className="mt-5 flex w-full items-center justify-between border-t border-border pt-4 text-xs">
              <span className="font-medium text-muted">
                {part2QuestionCount} questions
              </span>
              <span className="font-semibold text-primary transition group-hover:translate-x-0.5">
                Start →
              </span>
            </div>
          </button>
        )}

        {onSelectB2L45 && (
          <button
            type="button"
            onClick={onSelectB2L45}
            className="card-tile group flex flex-col items-start text-left"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-100">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 text-accent-700"
                aria-hidden
              >
                <path
                  d="M4 19.5V6a2 2 0 012-2h9l5 5v10.5a2 2 0 01-2 2H6a2 2 0 01-2-2z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 13h6M9 16.5h4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h3 className="jp mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-accent-700">
              4・5課 まとめ
            </h3>
            <h3 className="text-lg font-bold text-ink">Lessons 4–5 review</h3>
            <p className="mt-1.5 text-sm text-muted">
              Particles, then passive I/II, ために・ように, commands, ように言う, てほしい, まま…
            </p>
            <div className="mt-5 flex w-full items-center justify-between border-t border-border pt-4 text-xs">
              <span className="font-medium text-muted">
                {b2l45QuestionCount} questions
              </span>
              <span className="font-semibold text-primary transition group-hover:translate-x-0.5">
                Start →
              </span>
            </div>
          </button>
        )}

        {onSelectB2L46 && (
          <button
            type="button"
            onClick={onSelectB2L46}
            className="card-tile group flex flex-col items-start text-left"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-100">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 text-accent-700"
                aria-hidden
              >
                <path
                  d="M4 19.5V6a2 2 0 012-2h9l5 5v10.5a2 2 0 01-2 2H6a2 2 0 01-2-2z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 13h6M9 16.5h4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h3 className="jp mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-accent-700">
              4〜6課 まとめ
            </h3>
            <h3 className="text-lg font-bold text-ink">Lessons 4–6 review</h3>
            <p className="mt-1.5 text-sm text-muted">
              Worksheets: 6課 particles, 表現・副詞, 文法33–49
            </p>
            <div className="mt-5 flex w-full items-center justify-between border-t border-border pt-4 text-xs">
              <span className="font-medium text-muted">
                {b2l46QuestionCount} questions
              </span>
              <span className="font-semibold text-primary transition group-hover:translate-x-0.5">
                Start →
              </span>
            </div>
          </button>
        )}

        {onSelectKeigo && (
          <button
            type="button"
            onClick={onSelectKeigo}
            className="card-tile group flex flex-col items-start text-left"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-100">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 text-accent-700"
                aria-hidden
              >
                <path
                  d="M4 19.5V6a2 2 0 012-2h9l5 5v10.5a2 2 0 01-2 2H6a2 2 0 01-2-2z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 13h6M9 16.5h4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h3 className="jp mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-accent-700">
              けいご うち・よそ
            </h3>
            <h3 className="text-lg font-bold text-ink">うち or よそ？ · Uchi vs Yoso</h3>
            <p className="mt-1.5 text-sm text-muted">
              Your side or theirs? Pick the humble (けんじょうご) or respectful (そんけいご) verb.
            </p>
            <div className="mt-5 flex w-full items-center justify-between border-t border-border pt-4 text-xs">
              <span className="font-medium text-muted">
                {keigoQuestionCount} questions
              </span>
              <span className="font-semibold text-primary transition group-hover:translate-x-0.5">
                Start →
              </span>
            </div>
          </button>
        )}

        {onSelectMcq && (
          <button
            type="button"
            onClick={onSelectMcq}
            className="card-tile group flex flex-col items-start text-left"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 text-primary"
                aria-hidden
              >
                <path
                  d="M9 12.5l2 2 4-4.5M12 3a9 9 0 100 18 9 9 0 000-18z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-bold text-ink">Grammar quiz</h3>
            <p className="mt-1.5 text-sm text-muted">
              Multiple-choice questions across all grammar notions.
            </p>
            <div className="mt-5 flex w-full items-center justify-between border-t border-border pt-4 text-xs">
              <span className="font-medium text-muted">
                {mcqQuestionCount} questions
              </span>
              <span className="font-semibold text-primary transition group-hover:translate-x-0.5">
                Start →
              </span>
            </div>
          </button>
        )}

        {onSelectExam && (
          <button
            type="button"
            onClick={onSelectExam}
            className="card-tile group flex flex-col items-start text-left"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-100">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 text-accent-700"
                aria-hidden
              >
                <path
                  d="M4 19.5V6a2 2 0 012-2h9l5 5v10.5a2 2 0 01-2 2H6a2 2 0 01-2-2z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 13h6M9 16.5h4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h3 className="jp mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-accent-700">
              中間テスト練習問題
            </h3>
            <h3 className="text-lg font-bold text-ink">Mock exam · N5</h3>
            <p className="mt-1.5 text-sm text-muted">
              Fill-in-the-blank practice exam, JLPT N5 style.
            </p>
            <div className="mt-5 flex w-full items-center justify-between border-t border-border pt-4 text-xs">
              <span className="font-medium text-muted">
                {examBlankCount} blanks · {examSectionCount} sections
              </span>
              <span className="font-semibold text-primary transition group-hover:translate-x-0.5">
                Start →
              </span>
            </div>
          </button>
        )}

        {onSelectTraining && (
          <button
            type="button"
            onClick={onSelectTraining}
            className="card-tile group flex flex-col items-start text-left"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-100">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 text-accent-700"
                aria-hidden
              >
                <path
                  d="M12 20l9-5-9-5-9 5 9 5z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 12.5V5m0 0L4.5 9m7.5-4L19.5 9"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="jp mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-accent-700">
              クイズ②前 復習プリント
            </h3>
            <h3 className="text-lg font-bold text-ink">Training quiz</h3>
            <p className="mt-1.5 text-sm text-muted">
              Mixed review for L4–L5: particles, verbs, choices, and free answers.
            </p>
            <div className="mt-5 flex w-full items-center justify-between border-t border-border pt-4 text-xs">
              <span className="font-medium text-muted">
                {trainingQuestionCount} questions · {trainingSectionCount} sections
              </span>
              <span className="font-semibold text-primary transition group-hover:translate-x-0.5">
                Start →
              </span>
            </div>
          </button>
        )}

        {onSelectChallenge && (
          <button
            type="button"
            onClick={onSelectChallenge}
            className="card-tile group flex flex-col items-start text-left"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-100">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 text-accent-700"
                aria-hidden
              >
                <path
                  d="M13 2L4.5 13.5H11L10 22L19.5 10H13L13 2Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="jp mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-accent-700">
              チャレンジ・クイズ
            </h3>
            <h3 className="text-lg font-bold text-ink">Challenge quiz</h3>
            <p className="mt-1.5 text-sm text-muted">
              Dense, trap-heavy grammar review — no easy points.
            </p>
            <div className="mt-5 flex w-full items-center justify-between border-t border-border pt-4 text-xs">
              <span className="font-medium text-muted">
                {challengeQuestionCount} questions · {challengeSectionCount} sections
              </span>
              <span className="font-semibold text-primary transition group-hover:translate-x-0.5">
                Start →
              </span>
            </div>
          </button>
        )}

        {onSelectKimatsu && (
          <button
            type="button"
            onClick={onSelectKimatsu}
            className="card-tile group flex flex-col items-start text-left"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-100">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 text-accent-700"
                aria-hidden
              >
                <path
                  d="M9 4.5h9.5a1 1 0 011 1V19a1 1 0 01-1 1H6a1.5 1.5 0 01-1.5-1.5V6A1.5 1.5 0 016 4.5H9zm0 0V2.5m5 2V2.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 9.5h8M8 13h8M8 16.5h5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h3 className="jp mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-accent-700">
              期末復習問題
            </h3>
            <h3 className="text-lg font-bold text-ink">End-of-term review</h3>
            <p className="mt-1.5 text-sm text-muted">
              Full L1–L6 review: particles, verbs, reading, and free-answer speaking practice.
            </p>
            <div className="mt-5 flex w-full items-center justify-between border-t border-border pt-4 text-xs">
              <span className="font-medium text-muted">
                {kimatsuQuestionCount} questions · {kimatsuSectionCount} sections
              </span>
              <span className="font-semibold text-primary transition group-hover:translate-x-0.5">
                Start →
              </span>
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
