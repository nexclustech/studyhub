import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Course, SkillProgram } from '../types/studyhub';

interface SkillTracksViewProps {
  programs: SkillProgram[];
  courses: Course[];
  onOpenCourse: (courseId: string) => void;
}

export const SkillTracksView: React.FC<SkillTracksViewProps> = ({
  programs,
  courses,
  onOpenCourse,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold text-emerald-800">
          Structured Learning Pathways
        </p>
        <h1 className="font-display text-3xl font-bold text-slate-900 text-balance">
          Skill-Development Programs
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Curated multi-course sequences designed for university entry exams,
          board distinctions, and remote software and freelancing careers across
          Pakistan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {programs.map((program, idx) => {
          const linkedCourses = program.featuredCourseIds
            .map((id) => courses.find((c) => c.id === id))
            .filter((c): c is Course => Boolean(c));

          return (
            <article
              key={program.id}
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-emerald-800 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{program.audience}</span>
                  <span aria-hidden="true">·</span>
                  <span>{program.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span>{program.pace}</span>
                </div>

                <h2 className="font-display text-xl font-bold text-slate-900 leading-snug">
                  {program.title}
                </h2>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {program.summary}
                </p>

                <ul className="space-y-2 pt-2">
                  {program.outcomes.map((outcome, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <p className="text-xs font-semibold text-slate-500">
                  Included Courses
                </p>
                <div className="space-y-2">
                  {linkedCourses.map((course) => (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => onOpenCourse(course.id)}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg border border-slate-200 hover:border-emerald-700 hover:bg-emerald-50/40 text-left transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {course.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          {course.instructor} · {course.totalDuration}
                        </p>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-emerald-700 shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
