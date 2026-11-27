import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, RotateCcw, XCircle } from 'lucide-react';
import { QuizAttempt, QuizQuestion } from '../types/studyhub';

interface QuizRunnerProps {
  courseTitle: string;
  questions: QuizQuestion[];
  previousAttempt?: QuizAttempt;
  onSaveAttempt: (attempt: QuizAttempt) => void;
}

export const QuizRunner: React.FC<QuizRunnerProps> = ({
  courseTitle,
  questions,
  previousAttempt,
  onSaveAttempt,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
    setElapsedSeconds(0);
  }, [courseTitle]);

  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted]);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;

  const computedScore = questions.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (submitted) return;
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    onSaveAttempt({
      score: computedScore,
      total: questions.length,
      lastAttemptAt: new Date().toISOString(),
      answers,
    });
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setElapsedSeconds(0);
  };

  const mins = Math.floor(elapsedSeconds / 60);
  const secs = elapsedSeconds % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-slate-500">Practice Assessment</p>
          <h3 className="font-display text-lg font-semibold text-slate-900 mt-0.5">
            {courseTitle}
          </h3>
        </div>

        <div className="flex items-center gap-5 text-xs text-slate-600">
          {previousAttempt && (
            <span className="tabular-nums">
              Best Score:{' '}
              <strong className="font-semibold text-slate-900">
                {previousAttempt.score}/{previousAttempt.total}
              </strong>
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-slate-700">
            <Clock className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            {formattedTime}
          </span>
        </div>
      </div>

      {/* Results Banner after submission */}
      {submitted && (
        <div className="p-5 rounded-lg bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-900 tabular-nums">
              You scored {computedScore} out of {questions.length} (
              {Math.round((computedScore / questions.length) * 100)}%)
            </p>
            <p className="text-xs text-slate-600 mt-1">
              {computedScore === questions.length
                ? 'Mastery achieved. Review the explanations below to reinforce concepts.'
                : 'Review each explanation below and retake the quiz whenever ready.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-800 cursor-pointer min-h-[40px]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Retake Quiz</span>
          </button>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-7">
        {questions.map((q, qIdx) => {
          const selected = answers[q.id];
          const isCorrect = selected === q.correctIndex;

          return (
            <div key={q.id} className="space-y-3">
              <div className="flex items-start justify-between gap-4">
                <p className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed">
                  <span className="font-mono text-xs text-slate-500 mr-2 tabular-nums">
                    {String(qIdx + 1).padStart(2, '0')}.
                  </span>
                  {q.prompt}
                </p>
                {submitted && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                      isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Correct</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Review</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const isSelected = selected === optIdx;
                  const isCorrectOption = q.correctIndex === optIdx;

                  let stateStyle =
                    'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50';

                  if (submitted) {
                    if (isCorrectOption) {
                      stateStyle =
                        'bg-emerald-50 border-emerald-600 text-emerald-950 font-medium';
                    } else if (isSelected && !isCorrectOption) {
                      stateStyle =
                        'bg-rose-50 border-rose-500 text-rose-950';
                    } else {
                      stateStyle = 'bg-slate-50 border-slate-200 text-slate-500';
                    }
                  } else if (isSelected) {
                    stateStyle =
                      'bg-emerald-50 border-emerald-700 text-emerald-950 font-medium';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      className={`text-left px-4 py-3 rounded-lg border text-sm transition-colors cursor-pointer disabled:cursor-default min-h-[44px] flex items-start gap-2.5 ${stateStyle}`}
                    >
                      <span className="font-mono text-xs text-slate-500 mt-0.5 shrink-0">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
                  <strong className="font-semibold text-slate-800">Explanation: </strong>
                  {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-slate-500 tabular-nums">
            {answeredCount} of {questions.length} questions answered
          </span>
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmit}
            className="px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-200 disabled:text-slate-500 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed min-h-[44px]"
          >
            Submit Answers
          </button>
        </div>
      )}
    </div>
  );
};
