import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { CourseCard } from './components/CourseCard';
import { CourseWorkspace } from './components/CourseWorkspace';
import { GoalsView } from './components/GoalsView';
import { MyLearningView } from './components/MyLearningView';
import { Navbar } from './components/Navbar';
import { QuizzesView } from './components/QuizzesView';
import { ResilientImage } from './components/ResilientImage';
import { SkillTracksView } from './components/SkillTracksView';
import {
  COURSES,
  HERO_IMAGE_PATH,
  SKILL_PROGRAMS,
  STUDENT_TESTIMONIALS,
} from './data/studyhubData';
import { useStudyHubState } from './hooks/useStudyHubState';
import { LearnerLevel, NavigationTab, SubjectArea } from './types/studyhub';

const LEVEL_FILTERS: Array<'All' | LearnerLevel> = [
  'All',
  'School',
  'College',
  'University',
  'Professional Skills',
];

const SUBJECT_FILTERS: Array<'All' | SubjectArea> = [
  'All',
  'Physics',
  'Mathematics',
  'Computing',
  'Chemistry',
  'Career Skills',
];

export default function App() {
  const {
    state,
    toggleFavoriteCourse,
    toggleLessonComplete,
    setActiveLesson,
    saveQuizResult,
    toggleSavedMaterial,
    addGoal,
    updateGoalProgress,
    toggleGoalCompleted,
    deleteGoal,
  } = useStudyHubState();

  const [activeTab, setActiveTab] = useState<NavigationTab>('explore');
  const [openCourseId, setOpenCourseId] = useState<string | null>(null);
  const [levelFilter, setLevelFilter] = useState<'All' | LearnerLevel>('All');
  const [subjectFilter, setSubjectFilter] = useState<'All' | SubjectArea>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const catalogRef = useRef<HTMLElement | null>(null);

  const activeCourse = useMemo(() => {
    if (!openCourseId) return null;
    return COURSES.find((c) => c.id === openCourseId) ?? null;
  }, [openCourseId]);

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (levelFilter !== 'All' && course.level !== levelFilter) return false;
      if (subjectFilter !== 'All' && course.subject !== subjectFilter) return false;
      if (favoritesOnly && !state.favoriteCourseIds.includes(course.id)) {
        return false;
      }
      if (!query) return true;
      return (
        course.title.toLowerCase().includes(query) ||
        course.subtitle.toLowerCase().includes(query) ||
        course.subject.toLowerCase().includes(query) ||
        course.instructor.toLowerCase().includes(query) ||
        course.curriculumLabel.toLowerCase().includes(query)
      );
    });
  }, [
    favoritesOnly,
    levelFilter,
    searchQuery,
    state.favoriteCourseIds,
    subjectFilter,
  ]);

  const handleOpenCourse = (courseId: string) => {
    const targetCourse = COURSES.find((c) => c.id === courseId);
    if (!targetCourse) return;
    const lessonId =
      state.lastActiveLesson.courseId === courseId
        ? state.lastActiveLesson.lessonId
        : targetCourse.lessons[0].id;
    setActiveLesson(courseId, lessonId);
    setOpenCourseId(courseId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeLearning = () => {
    const courseId = state.lastActiveLesson.courseId || COURSES[0].id;
    handleOpenCourse(courseId);
  };

  const handleNavigate = (tab: NavigationTab) => {
    setOpenCourseId(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeTab={activeTab}
        isCourseOpen={Boolean(activeCourse)}
        onNavigate={handleNavigate}
        onResumeLearning={handleResumeLearning}
      />

      <main className="flex-1">
        {activeCourse ? (
          <CourseWorkspace
            course={activeCourse}
            activeLessonId={
              state.lastActiveLesson.courseId === activeCourse.id
                ? state.lastActiveLesson.lessonId
                : activeCourse.lessons[0].id
            }
            completedLessonIds={state.completedLessons[activeCourse.id] ?? []}
            isFavorite={state.favoriteCourseIds.includes(activeCourse.id)}
            savedMaterialIds={state.savedMaterialIds}
            quizAttempt={state.quizResults[activeCourse.id]}
            onBack={() => setOpenCourseId(null)}
            onSelectLesson={(lessonId) =>
              setActiveLesson(activeCourse.id, lessonId)
            }
            onToggleLessonComplete={(lessonId) =>
              toggleLessonComplete(activeCourse.id, lessonId)
            }
            onToggleFavorite={() => toggleFavoriteCourse(activeCourse.id)}
            onToggleSavedMaterial={toggleSavedMaterial}
            onSaveQuizAttempt={(attempt) =>
              saveQuizResult(activeCourse.id, attempt)
            }
          />
        ) : activeTab === 'tracks' ? (
          <SkillTracksView
            programs={SKILL_PROGRAMS}
            courses={COURSES}
            onOpenCourse={handleOpenCourse}
          />
        ) : activeTab === 'learning' ? (
          <MyLearningView
            courses={COURSES}
            completedLessons={state.completedLessons}
            favoriteCourseIds={state.favoriteCourseIds}
            savedMaterialIds={state.savedMaterialIds}
            quizResults={state.quizResults}
            studyMinutesTotal={state.studyMinutesTotal}
            onOpenCourse={handleOpenCourse}
            onToggleFavorite={toggleFavoriteCourse}
            onToggleSavedMaterial={toggleSavedMaterial}
            onExploreCourses={() => handleNavigate('explore')}
          />
        ) : activeTab === 'quizzes' ? (
          <QuizzesView
            courses={COURSES}
            quizResults={state.quizResults}
            onSaveQuizAttempt={saveQuizResult}
          />
        ) : activeTab === 'goals' ? (
          <GoalsView
            goals={state.goals}
            courses={COURSES}
            onAddGoal={addGoal}
            onUpdateProgress={updateGoalProgress}
            onToggleCompleted={toggleGoalCompleted}
            onDeleteGoal={deleteGoal}
            onOpenCourse={handleOpenCourse}
          />
        ) : (
          /* Explore / Home View */
          <div className="space-y-16 pb-16">
            {/* Section 1: Hero Split + 4-Column Capability Strip */}
            <section className="bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                  {/* Left Hero Copy */}
                  <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                    <div className="space-y-4">
                      <p className="text-xs font-semibold text-emerald-800">
                        Built for Students & Learners Across Pakistan
                      </p>
                      <h1 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.12] text-balance max-w-xl">
                        StudyHub – Your Future Starts with Learning.
                      </h1>
                      <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                        Learn Today. Build a Better Tomorrow. Explore video
                        lectures, organized study materials, practice quizzes,
                        and skill-development tracks for school, college,
                        university, and career growth at your own pace.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={scrollToCatalog}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors cursor-pointer min-h-[44px]"
                      >
                        <span>Explore Courses</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleNavigate('tracks')}
                        className="px-5 py-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors cursor-pointer min-h-[44px]"
                      >
                        Discover Skill Tracks
                      </button>
                    </div>

                    <p className="text-xs text-slate-500 pt-1">
                      Matric & O-Level · FSc, ECAT & MDCAT · University STEM ·
                      Freelancing & Career Skills
                    </p>
                  </div>

                  {/* Right Hero Photograph */}
                  <div className="lg:col-span-6">
                    <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                      <ResilientImage
                        src={HERO_IMAGE_PATH}
                        alt="Students across Pakistan collaborating with laptops and textbooks in a bright study hall"
                        fallbackLabel="StudyHub Learning Community"
                        className="w-full h-full lg:h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Full-Width 4-Column Feature Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-slate-50/70">
                  <div className="p-5 space-y-1">
                    <p className="font-mono text-xs font-semibold text-emerald-800">
                      01.
                    </p>
                    <h2 className="font-display text-sm font-semibold text-slate-900">
                      Self-Paced Video Lectures
                    </h2>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Chaptered lessons with adjustable playback speed and live
                      board captions.
                    </p>
                  </div>

                  <div className="p-5 space-y-1">
                    <p className="font-mono text-xs font-semibold text-emerald-800">
                      02.
                    </p>
                    <h2 className="font-display text-sm font-semibold text-slate-900">
                      Organized Study Materials
                    </h2>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Read or download concise formula sheets, worked examples,
                      and revision guides.
                    </p>
                  </div>

                  <div className="p-5 space-y-1">
                    <p className="font-mono text-xs font-semibold text-emerald-800">
                      03.
                    </p>
                    <h2 className="font-display text-sm font-semibold text-slate-900">
                      Quizzes & Practice Tests
                    </h2>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Timed subject tests with instant grading and clear answer
                      explanations.
                    </p>
                  </div>

                  <div className="p-5 space-y-1">
                    <p className="font-mono text-xs font-semibold text-emerald-800">
                      04.
                    </p>
                    <h2 className="font-display text-sm font-semibold text-slate-900">
                      Personal Goals & Progress
                    </h2>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Bookmark favourite courses, log completed lessons, and
                      manage study goals.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Course Catalog & Interactive Filters */}
            <section
              ref={catalogRef}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-emerald-800">
                    Course Directory
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                    Explore Courses by Subject & Level
                  </h2>
                </div>

                {/* Search Input */}
                <div className="relative w-full md:w-80">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search physics, calculus, Python..."
                    aria-label="Search courses"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700"
                  />
                </div>
              </div>

              {/* Filter Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
                {/* Level Segmented Buttons */}
                <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {LEVEL_FILTERS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setLevelFilter(lvl)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                        levelFilter === lvl
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {lvl === 'All' ? 'All Levels' : lvl}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <select
                    value={subjectFilter}
                    aria-label="Filter by subject"
                    onChange={(e) =>
                      setSubjectFilter(e.target.value as 'All' | SubjectArea)
                    }
                    className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-700 min-h-[40px] cursor-pointer"
                  >
                    {SUBJECT_FILTERS.map((subj) => (
                      <option key={subj} value={subj}>
                        {subj === 'All' ? 'All Subjects' : subj}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => setFavoritesOnly((prev) => !prev)}
                    aria-pressed={favoritesOnly}
                    className={`px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                      favoritesOnly
                        ? 'bg-emerald-50 border-emerald-700 text-emerald-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Saved Favourites ({state.favoriteCourseIds.length})
                  </button>
                </div>
              </div>

              {/* Course Grid */}
              {filteredCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCourses.map((course) => (
                    <CourseCard
                      key={course.id}
                      course={course}
                      completedLessonIds={state.completedLessons[course.id] ?? []}
                      isFavorite={state.favoriteCourseIds.includes(course.id)}
                      onOpenCourse={handleOpenCourse}
                      onToggleFavorite={toggleFavoriteCourse}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    No matching courses found
                  </h3>
                  <p className="text-sm text-slate-600">
                    Try clearing one of your active level, subject, or search
                    filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setLevelFilter('All');
                      setSubjectFilter('All');
                      setFavoritesOnly(false);
                      setSearchQuery('');
                    }}
                    className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer min-h-[40px]"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </section>

            {/* Section 3: Skill-Development Programs Highlight */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-emerald-800">
                    Career & Exam Pathways
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                    Skill-Development Programs
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigate('tracks')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-900 cursor-pointer"
                >
                  <span>View all 4 tracks</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {SKILL_PROGRAMS.slice(0, 2).map((program, idx) => (
                  <div
                    key={program.id}
                    className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-semibold text-emerald-800">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span>{program.audience}</span>
                        <span aria-hidden="true">·</span>
                        <span>{program.duration}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        {program.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {program.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                      <span className="text-xs text-slate-500">
                        Recommended pace: {program.pace}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleOpenCourse(program.featuredCourseIds[0])
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors cursor-pointer min-h-[40px]"
                      >
                        <span>Start First Course</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 4: Attributable Student Outcomes */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs font-semibold text-emerald-800">
                  Learner Outcomes Across Pakistan
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  StudyHub – Learn. Grow. Succeed!
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {STUDENT_TESTIMONIALS.map((item) => (
                  <blockquote
                    key={item.id}
                    className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <p className="text-xs font-semibold text-emerald-800">
                        {item.outcome}
                      </p>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        “{item.quote}”
                      </p>
                    </div>

                    <footer className="pt-4 border-t border-slate-100">
                      <p className="text-sm font-semibold text-slate-900">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {item.role} · {item.institution}, {item.city}
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-base font-bold text-slate-900">
              StudyHub – Learn. Grow. Succeed!
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Learn Today. Build a Better Tomorrow. Accessible self-paced
              education across Pakistan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
            <button
              type="button"
              onClick={() => handleNavigate('explore')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Courses
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('tracks')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Skill Tracks
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('quizzes')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Quizzes
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('goals')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Learning Goals
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
