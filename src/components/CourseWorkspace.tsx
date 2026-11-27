import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Circle,
  Download,
  FileText,
  X,
} from 'lucide-react';
import { Course, QuizAttempt, StudyMaterial } from '../types/studyhub';
import { LectureVideoPlayer } from './LectureVideoPlayer';
import { QuizRunner } from './QuizRunner';

interface CourseWorkspaceProps {
  course: Course;
  activeLessonId: string;
  completedLessonIds: string[];
  isFavorite: boolean;
  savedMaterialIds: string[];
  quizAttempt?: QuizAttempt;
  onBack: () => void;
  onSelectLesson: (lessonId: string) => void;
  onToggleLessonComplete: (lessonId: string) => void;
  onToggleFavorite: () => void;
  onToggleSavedMaterial: (materialId: string) => void;
  onSaveQuizAttempt: (attempt: QuizAttempt) => void;
}

type WorkspaceSubTab = 'overview' | 'materials' | 'quiz';

export const CourseWorkspace: React.FC<CourseWorkspaceProps> = ({
  course,
  activeLessonId,
  completedLessonIds,
  isFavorite,
  savedMaterialIds,
  quizAttempt,
  onBack,
  onSelectLesson,
  onToggleLessonComplete,
  onToggleFavorite,
  onToggleSavedMaterial,
  onSaveQuizAttempt,
}) => {
  const [subTab, setSubTab] = useState<WorkspaceSubTab>('overview');
  const [previewMaterial, setPreviewMaterial] = useState<StudyMaterial | null>(
    null
  );

  const activeLesson = useMemo(() => {
    return (
      course.lessons.find((l) => l.id === activeLessonId) ?? course.lessons[0]
    );
  }, [activeLessonId, course.lessons]);

  const activeIndex = course.lessons.findIndex((l) => l.id === activeLesson.id);
  const nextLesson =
    activeIndex >= 0 && activeIndex < course.lessons.length - 1
      ? course.lessons[activeIndex + 1]
      : null;

  const progressPct = Math.round(
    (completedLessonIds.length / course.lessons.length) * 100
  );

  // Group lessons by moduleTitle preserving order
  const groupedModules = useMemo(() => {
    const map = new Map<string, typeof course.lessons>();
    for (const lesson of course.lessons) {
      const existing = map.get(lesson.moduleTitle) ?? [];
      existing.push(lesson);
      map.set(lesson.moduleTitle, existing);
    }
    return Array.from(map.entries());
  }, [course.lessons]);

  const handleDownloadMaterial = (mat: StudyMaterial) => {
    const blob = new Blob([mat.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${mat.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Course Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Courses</span>
          </button>

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
            {course.title}
          </h1>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-medium text-emerald-800">
              {course.curriculumLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {course.instructor} ({course.city})
            </span>
            <span aria-hidden="true">·</span>
            <span>Self-Paced Access</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleFavorite}
          aria-pressed={isFavorite}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer min-h-[40px] ${
            isFavorite
              ? 'bg-emerald-50 border-emerald-700 text-emerald-900'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Bookmark
            className={`w-4 h-4 ${isFavorite ? 'fill-current text-emerald-700' : ''}`}
            aria-hidden="true"
          />
          <span>{isFavorite ? 'Saved to Favourites' : 'Save Course'}</span>
        </button>
      </div>

      {/* Two-Zone Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left/Main Zone: Lecture Video Player + Tabbed Lesson Content */}
        <div className="lg:col-span-8 space-y-6">
          <LectureVideoPlayer
            lesson={activeLesson}
            instructor={course.instructor}
            isCompleted={completedLessonIds.includes(activeLesson.id)}
            onToggleComplete={() => onToggleLessonComplete(activeLesson.id)}
          />

          {/* Sub-navigation tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
            {(
              [
                { id: 'overview', label: 'Lesson Overview' },
                {
                  id: 'materials',
                  label: `Study Materials (${course.materials.length})`,
                },
                {
                  id: 'quiz',
                  label: `Practice Quiz (${course.quiz.length})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                  subTab === tab.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Panel: Lesson Overview */}
          {subTab === 'overview' && (
            <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-emerald-800">
                    {activeLesson.moduleTitle}
                  </p>
                  <h2 className="font-display text-xl font-semibold text-slate-900 mt-1">
                    {activeLesson.title}
                  </h2>
                </div>
                {nextLesson && (
                  <button
                    type="button"
                    onClick={() => onSelectLesson(nextLesson.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors cursor-pointer min-h-[40px]"
                  >
                    <span>Next Lesson</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {activeLesson.summary}
              </p>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h3 className="text-sm font-semibold text-slate-900">
                  Key Learning Takeaways
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  {activeLesson.keyTakeaways.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-emerald-700 mt-1 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <h3 className="text-sm font-semibold text-slate-900 mb-1">
                  About This Course
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {course.description}
                </p>
              </div>
            </section>
          )}

          {/* Tab Panel: Organized Study Materials */}
          {subTab === 'materials' && (
            <section className="space-y-4">
              {course.materials.map((mat) => {
                const isSaved = savedMaterialIds.includes(mat.id);
                return (
                  <div
                    key={mat.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-emerald-800">
                          {mat.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{mat.pagesOrSize}</span>
                      </div>
                      <h3 className="font-display text-base font-semibold text-slate-900">
                        {mat.title}
                      </h3>
                      <p className="text-sm text-slate-600">{mat.summary}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleSavedMaterial(mat.id)}
                        aria-pressed={isSaved}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer min-h-[40px] ${
                          isSaved
                            ? 'bg-emerald-50 border-emerald-700 text-emerald-900'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Bookmark
                          className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`}
                          aria-hidden="true"
                        />
                        <span>{isSaved ? 'Saved' : 'Save'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPreviewMaterial(mat)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 transition-colors cursor-pointer min-h-[40px]"
                      >
                        <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Read Notes</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDownloadMaterial(mat)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-xs font-semibold text-white transition-colors cursor-pointer min-h-[40px]"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </section>
          )}

          {/* Tab Panel: Practice Quiz */}
          {subTab === 'quiz' && (
            <QuizRunner
              courseTitle={course.title}
              questions={course.quiz}
              previousAttempt={quizAttempt}
              onSaveAttempt={onSaveQuizAttempt}
            />
          )}
        </div>

        {/* Right Zone: Syllabus & Progress Rail */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-5">
          <div className="space-y-2 pb-4 border-b border-slate-100">
            <div className="flex items-center justify-between text-sm">
              <h2 className="font-display font-semibold text-slate-900">
                Course Syllabus
              </h2>
              <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                {progressPct}% complete
              </span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-700 rounded-full transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="text-xs text-slate-500 tabular-nums">
              {completedLessonIds.length} of {course.lessons.length} lessons completed
            </p>
          </div>

          <div className="space-y-5">
            {groupedModules.map(([moduleTitle, moduleLessons]) => (
              <div key={moduleTitle} className="space-y-2">
                <h3 className="text-xs font-semibold text-slate-500">
                  {moduleTitle}
                </h3>
                <div className="space-y-1.5">
                  {moduleLessons.map((lesson) => {
                    const isActive = lesson.id === activeLesson.id;
                    const isDone = completedLessonIds.includes(lesson.id);

                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => {
                          onSelectLesson(lesson.id);
                          setSubTab('overview');
                        }}
                        className={`w-full text-left px-3 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                          isActive
                            ? 'bg-emerald-50 border-emerald-700 text-emerald-950'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span className="flex items-start gap-2.5 min-w-0">
                          {isDone ? (
                            <CheckCircle2
                              className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <Circle
                              className="w-4 h-4 text-slate-300 mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={`leading-snug ${
                              isActive ? 'font-semibold' : 'font-medium'
                            }`}
                          >
                            {lesson.title}
                          </span>
                        </span>

                        <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0 mt-0.5">
                          {lesson.duration}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* Inline Study Material Reader Modal */}
      {previewMaterial && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="material-modal-title"
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-xl">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-emerald-800">
                  {previewMaterial.category} · {previewMaterial.pagesOrSize}
                </p>
                <h3
                  id="material-modal-title"
                  className="font-display text-lg font-semibold text-slate-900"
                >
                  {previewMaterial.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewMaterial(null)}
                aria-label="Close material reader"
                className="w-10 h-10 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 bg-slate-50">
              <pre className="font-mono text-xs sm:text-sm text-slate-800 whitespace-pre-wrap leading-relaxed bg-white border border-slate-200 rounded-lg p-5">
                {previewMaterial.content}
              </pre>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-end gap-3 bg-white">
              <button
                type="button"
                onClick={() => setPreviewMaterial(null)}
                className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer min-h-[40px]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => handleDownloadMaterial(previewMaterial)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-xs font-semibold text-white cursor-pointer min-h-[40px]"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Study Sheet</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
