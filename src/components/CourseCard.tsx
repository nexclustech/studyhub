import React from 'react';
import { Bookmark, CheckCircle2 } from 'lucide-react';
import { Course } from '../types/studyhub';
import { ResilientImage } from './ResilientImage';

interface CourseCardProps {
  course: Course;
  completedLessonIds: string[];
  isFavorite: boolean;
  onOpenCourse: (courseId: string) => void;
  onToggleFavorite: (courseId: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  completedLessonIds,
  isFavorite,
  onOpenCourse,
  onToggleFavorite,
}) => {
  const totalLessons = course.lessons.length;
  const completedCount = completedLessonIds.length;
  const progressPct =
    totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-colors hover:border-slate-300">
      <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
        <ResilientImage
          src={course.thumbnail}
          alt={course.title}
          fallbackLabel={course.subject}
          className="w-full h-full object-cover"
        />
        <button
          type="button"
          onClick={() => onToggleFavorite(course.id)}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Remove ${course.title} from favourites`
              : `Save ${course.title} to favourites`
          }
          className={`absolute top-3 right-3 w-10 h-10 rounded-lg flex items-center justify-center transition-colors cursor-pointer border ${
            isFavorite
              ? 'bg-emerald-700 text-white border-emerald-700'
              : 'bg-white/95 text-slate-700 border-slate-200 hover:text-slate-900'
          }`}
        >
          <Bookmark
            className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          {/* Unboxed clean metadata line */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
            <span className="font-medium text-emerald-800">{course.level}</span>
            <span aria-hidden="true">·</span>
            <span>{course.subject}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{totalLessons} lessons</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{course.totalDuration}</span>
          </div>

          <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug">
            <button
              type="button"
              onClick={() => onOpenCourse(course.id)}
              className="text-left hover:text-emerald-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-sm"
            >
              {course.title}
            </button>
          </h3>

          <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
            {course.subtitle}
          </p>
        </div>

        <div className="space-y-3 pt-3 border-t border-slate-100">
          {completedCount > 0 && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span className="inline-flex items-center gap-1 font-medium text-emerald-800">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>In Progress</span>
                </span>
                <span className="font-mono tabular-nums">{progressPct}%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-700 rounded-full transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-3">
            <div className="text-xs text-slate-500 truncate">
              <span className="font-medium text-slate-700">{course.instructor}</span>
              <span aria-hidden="true"> · </span>
              <span>{course.city}</span>
            </div>

            <button
              type="button"
              onClick={() => onOpenCourse(course.id)}
              className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              {completedCount > 0 ? 'Continue' : 'Start Course'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
