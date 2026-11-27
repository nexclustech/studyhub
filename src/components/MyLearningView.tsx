import React, { useState } from 'react';
import { Bookmark, BookOpen, Download } from 'lucide-react';
import { Course, QuizAttempt, StudyMaterial } from '../types/studyhub';
import { CourseCard } from './CourseCard';

interface MyLearningViewProps {
  courses: Course[];
  completedLessons: Record<string, string[]>;
  favoriteCourseIds: string[];
  savedMaterialIds: string[];
  quizResults: Record<string, QuizAttempt>;
  studyMinutesTotal: number;
  onOpenCourse: (courseId: string) => void;
  onToggleFavorite: (courseId: string) => void;
  onToggleSavedMaterial: (materialId: string) => void;
  onExploreCourses: () => void;
}

export const MyLearningView: React.FC<MyLearningViewProps> = ({
  courses,
  completedLessons,
  favoriteCourseIds,
  savedMaterialIds,
  quizResults,
  studyMinutesTotal,
  onOpenCourse,
  onToggleFavorite,
  onToggleSavedMaterial,
  onExploreCourses,
}) => {
  const [filterTab, setFilterTab] = useState<'progress' | 'favorites' | 'materials'>(
    'progress'
  );

  const inProgressCourses = courses.filter(
    (c) => (completedLessons[c.id]?.length ?? 0) > 0
  );
  const favoriteCourses = courses.filter((c) => favoriteCourseIds.includes(c.id));

  const totalCompletedLessons = Object.values(completedLessons).reduce(
    (sum, ids) => sum + ids.length,
    0
  );

  const quizValues = Object.values(quizResults);
  const averageQuizPct =
    quizValues.length > 0
      ? Math.round(
          (quizValues.reduce((acc, q) => acc + q.score / q.total, 0) /
            quizValues.length) *
            100
        )
      : 0;

  const savedMaterialsList: Array<{ course: Course; material: StudyMaterial }> = [];
  for (const c of courses) {
    for (const m of c.materials) {
      if (savedMaterialIds.includes(m.id)) {
        savedMaterialsList.push({ course: c, material: m });
      }
    }
  }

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold text-emerald-800">
          Personal Progress & Library
        </p>
        <h1 className="font-display text-3xl font-bold text-slate-900 text-balance">
          My Learning Dashboard
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Track completed video lessons, revisit saved favourite courses, and
          access bookmarked study sheets at your own pace.
        </p>
      </div>

      {/* 4-Column Tabular KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Lessons Completed</p>
          <p className="font-display text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {totalCompletedLessons}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Study Time Logged</p>
          <p className="font-display text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {studyMinutesTotal} min
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Average Quiz Score</p>
          <p className="font-display text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {quizValues.length > 0 ? `${averageQuizPct}%` : '—'}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Saved Favourites</p>
          <p className="font-display text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {favoriteCourses.length}
          </p>
        </div>
      </div>

      {/* Segmented Switcher */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
        <button
          type="button"
          onClick={() => setFilterTab('progress')}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
            filterTab === 'progress'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          In Progress ({inProgressCourses.length})
        </button>
        <button
          type="button"
          onClick={() => setFilterTab('favorites')}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
            filterTab === 'favorites'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Saved Favourites ({favoriteCourses.length})
        </button>
        <button
          type="button"
          onClick={() => setFilterTab('materials')}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
            filterTab === 'materials'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Saved Materials ({savedMaterialsList.length})
        </button>
      </div>

      {filterTab === 'progress' && (
        <div>
          {inProgressCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {inProgressCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  completedLessonIds={completedLessons[course.id] ?? []}
                  isFavorite={favoriteCourseIds.includes(course.id)}
                  onOpenCourse={onOpenCourse}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
              <BookOpen className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-slate-900">
                No courses started yet
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Open any course and mark a video lesson complete to track your
                progress here.
              </p>
              <button
                type="button"
                onClick={onExploreCourses}
                className="px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer min-h-[40px]"
              >
                Explore Courses
              </button>
            </div>
          )}
        </div>
      )}

      {filterTab === 'favorites' && (
        <div>
          {favoriteCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  completedLessonIds={completedLessons[course.id] ?? []}
                  isFavorite={true}
                  onOpenCourse={onOpenCourse}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
              <Bookmark className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-slate-900">
                No favourite courses saved
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Bookmark courses while browsing to build your personal study list.
              </p>
              <button
                type="button"
                onClick={onExploreCourses}
                className="px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer min-h-[40px]"
              >
                Browse Courses
              </button>
            </div>
          )}
        </div>
      )}

      {filterTab === 'materials' && (
        <div className="space-y-3">
          {savedMaterialsList.length > 0 ? (
            savedMaterialsList.map(({ course, material }) => (
              <div
                key={material.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="text-xs text-slate-500">
                    {course.title} · {material.category}
                  </p>
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    {material.title}
                  </h3>
                  <p className="text-sm text-slate-600">{material.summary}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleSavedMaterial(material.id)}
                    className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer min-h-[40px]"
                  >
                    Remove
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadMaterial(material)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer min-h-[40px]"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                No saved study materials yet
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Save formula sheets or reference guides from inside any course to
                access them quickly here.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
