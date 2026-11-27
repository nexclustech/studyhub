import React, { useState } from 'react';
import { CheckCircle2, Circle, Plus, Trash2 } from 'lucide-react';
import { Course, LearningGoal } from '../types/studyhub';

interface GoalsViewProps {
  goals: LearningGoal[];
  courses: Course[];
  onAddGoal: (goal: Omit<LearningGoal, 'id' | 'createdAt' | 'completed'>) => void;
  onUpdateProgress: (goalId: string, progressPercent: number) => void;
  onToggleCompleted: (goalId: string) => void;
  onDeleteGoal: (goalId: string) => void;
  onOpenCourse: (courseId: string) => void;
}

export const GoalsView: React.FC<GoalsViewProps> = ({
  goals,
  courses,
  onAddGoal,
  onUpdateProgress,
  onToggleCompleted,
  onDeleteGoal,
  onOpenCourse,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<LearningGoal['category']>('Exam Prep');
  const [linkedCourseId, setLinkedCourseId] = useState<string>('');
  const [targetDate, setTargetDate] = useState('2026-12-30');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAddGoal({
      title: trimmed,
      category,
      linkedCourseId: linkedCourseId || undefined,
      targetDate,
      progressPercent: 0,
    });
    setTitle('');
    setLinkedCourseId('');
  };

  const filteredGoals = goals.filter((g) => {
    if (filter === 'active') return !g.completed;
    if (filter === 'completed') return g.completed;
    return true;
  });

  const activeCount = goals.filter((g) => !g.completed).length;
  const completedCount = goals.filter((g) => g.completed).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold text-emerald-800">
          Self-Paced Accountability
        </p>
        <h1 className="font-display text-3xl font-bold text-slate-900 text-balance">
          Personal Learning Goals
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Set clear milestones for board exams, entry tests, university courses,
          or career skills and update progress as you learn.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Create Goal Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-4"
        >
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Add Learning Goal
          </h2>

          <div className="space-y-1.5">
            <label
              htmlFor="goal-title"
              className="block text-xs font-semibold text-slate-700"
            >
              Goal Description
            </label>
            <input
              id="goal-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Revise all Optics chapters by Friday"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="goal-category"
              className="block text-xs font-semibold text-slate-700"
            >
              Category
            </label>
            <select
              id="goal-category"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as LearningGoal['category'])
              }
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:border-emerald-700"
            >
              <option value="Exam Prep">Exam Prep</option>
              <option value="Skill Building">Skill Building</option>
              <option value="Course Completion">Course Completion</option>
              <option value="Weekly Habit">Weekly Habit</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="goal-course"
              className="block text-xs font-semibold text-slate-700"
            >
              Link to Course (Optional)
            </label>
            <select
              id="goal-course"
              value={linkedCourseId}
              onChange={(e) => setLinkedCourseId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:border-emerald-700"
            >
              <option value="">No linked course</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="goal-date"
              className="block text-xs font-semibold text-slate-700"
            >
              Target Date
            </label>
            <input
              id="goal-date"
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 font-mono focus:outline-none focus:border-emerald-700"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors cursor-pointer min-h-[44px]"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Create Goal</span>
          </button>
        </form>

        {/* Goals List */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'all', label: `All (${goals.length})` },
                  { id: 'active', label: `Active (${activeCount})` },
                  { id: 'completed', label: `Completed (${completedCount})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                    filter === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {filteredGoals.length > 0 ? (
            <div className="space-y-3">
              {filteredGoals.map((goal) => {
                const linkedCourse = goal.linkedCourseId
                  ? courses.find((c) => c.id === goal.linkedCourseId)
                  : undefined;

                return (
                  <div
                    key={goal.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => onToggleCompleted(goal.id)}
                          aria-label={
                            goal.completed
                              ? `Mark "${goal.title}" as active`
                              : `Mark "${goal.title}" as complete`
                          }
                          className="mt-0.5 text-emerald-700 cursor-pointer shrink-0"
                        >
                          {goal.completed ? (
                            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                          ) : (
                            <Circle
                              className="w-5 h-5 text-slate-300 hover:text-emerald-700"
                              aria-hidden="true"
                            />
                          )}
                        </button>

                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span className="font-medium text-emerald-800">
                              {goal.category}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              Target: {goal.targetDate}
                            </span>
                            {goal.completed && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-semibold text-emerald-700">
                                  Achieved
                                </span>
                              </>
                            )}
                          </div>

                          <h3
                            className={`font-display text-base font-semibold ${
                              goal.completed
                                ? 'text-slate-500 line-through'
                                : 'text-slate-900'
                            }`}
                          >
                            {goal.title}
                          </h3>

                          {linkedCourse && (
                            <button
                              type="button"
                              onClick={() => onOpenCourse(linkedCourse.id)}
                              className="text-xs font-medium text-emerald-800 hover:underline cursor-pointer"
                            >
                              Open Course: {linkedCourse.title}
                            </button>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onDeleteGoal(goal.id)}
                        aria-label={`Delete goal ${goal.title}`}
                        className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-rose-600 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4 pt-2 border-t border-slate-100">
                      <label
                        htmlFor={`slider-${goal.id}`}
                        className="text-xs text-slate-600 shrink-0"
                      >
                        Progress
                      </label>
                      <input
                        id={`slider-${goal.id}`}
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        value={goal.progressPercent}
                        onChange={(e) =>
                          onUpdateProgress(goal.id, Number(e.target.value))
                        }
                        className="flex-1 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-700"
                      />
                      <span className="font-mono text-xs font-semibold text-slate-800 tabular-nums w-10 text-right">
                        {goal.progressPercent}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                No learning goals in this view
              </h3>
              <p className="text-sm text-slate-600">
                Use the form on the left to add a new study milestone.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
