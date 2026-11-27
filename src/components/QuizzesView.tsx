import React, { useState } from 'react';
import { CheckCircle2, ClipboardCheck } from 'lucide-react';
import { Course, QuizAttempt } from '../types/studyhub';
import { QuizRunner } from './QuizRunner';

interface QuizzesViewProps {
  courses: Course[];
  quizResults: Record<string, QuizAttempt>;
  onSaveQuizAttempt: (courseId: string, attempt: QuizAttempt) => void;
}

export const QuizzesView: React.FC<QuizzesViewProps> = ({
  courses,
  quizResults,
  onSaveQuizAttempt,
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    courses[0]?.id ?? ''
  );

  const selectedCourse =
    courses.find((c) => c.id === selectedCourseId) ?? courses[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold text-emerald-800">
          Practice & Self-Assessment
        </p>
        <h1 className="font-display text-3xl font-bold text-slate-900 text-balance">
          Quizzes & Practice Tests
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Test conceptual accuracy across school, college, university, and career
          subjects with instant answer explanations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Quiz Selector List */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="text-xs font-semibold text-slate-500">
            Select Subject Quiz
          </h2>
          <div className="space-y-2">
            {courses.map((course) => {
              const attempt = quizResults[course.id];
              const isSelected = course.id === selectedCourse.id;

              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setSelectedCourseId(course.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                    isSelected
                      ? 'bg-emerald-50 border-emerald-700'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      {course.subject} · {course.level}
                    </span>
                    <span className="font-mono tabular-nums">
                      {course.quiz.length} Qs
                    </span>
                  </div>
                  <p className="font-display text-sm font-semibold text-slate-900 leading-snug">
                    {course.title}
                  </p>
                  {attempt ? (
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 tabular-nums pt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        Best Score: {attempt.score}/{attempt.total} (
                        {Math.round((attempt.score / attempt.total) * 100)}%)
                      </span>
                    </p>
                  ) : (
                    <p className="inline-flex items-center gap-1.5 text-xs text-slate-500 pt-0.5">
                      <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Not attempted yet</span>
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Quiz Runner */}
        <div className="lg:col-span-8">
          <QuizRunner
            courseTitle={selectedCourse.title}
            questions={selectedCourse.quiz}
            previousAttempt={quizResults[selectedCourse.id]}
            onSaveAttempt={(attempt) =>
              onSaveQuizAttempt(selectedCourse.id, attempt)
            }
          />
        </div>
      </div>
    </div>
  );
};
