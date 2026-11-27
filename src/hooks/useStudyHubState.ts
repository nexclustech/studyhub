import { useCallback, useEffect, useState } from 'react';
import { LearningGoal, QuizAttempt, StudyHubState } from '../types/studyhub';

const STORAGE_KEY = 'studyhub_learner_state_v1';

const DEFAULT_STATE: StudyHubState = {
  completedLessons: {
    'fsc-physics-optics': ['phys-1'],
    'python-data-analytics': ['py-1'],
  },
  favoriteCourseIds: ['fsc-physics-optics', 'python-data-analytics'],
  quizResults: {
    'fsc-physics-optics': {
      score: 4,
      total: 5,
      lastAttemptAt: '2026-11-24T14:20:00Z',
      answers: {
        'q-phys-1': 2,
        'q-phys-2': 1,
        'q-phys-3': 1,
        'q-phys-4': 2,
        'q-phys-5': 0,
      },
    },
  },
  goals: [
    {
      id: 'goal-1',
      title: 'Complete FSc Optics & Waves before monthly mock test',
      category: 'Exam Prep',
      linkedCourseId: 'fsc-physics-optics',
      targetDate: '2026-12-10',
      progressPercent: 60,
      completed: false,
      createdAt: '2026-11-20T09:00:00Z',
    },
    {
      id: 'goal-2',
      title: 'Finish Python Data Wrangling module & publish 1 case study',
      category: 'Skill Building',
      linkedCourseId: 'python-data-analytics',
      targetDate: '2026-12-20',
      progressPercent: 50,
      completed: false,
      createdAt: '2026-11-22T11:30:00Z',
    },
    {
      id: 'goal-3',
      title: 'Score 80%+ on Applied Calculus Quiz',
      category: 'Course Completion',
      linkedCourseId: 'uni-applied-calculus',
      targetDate: '2026-12-05',
      progressPercent: 100,
      completed: true,
      createdAt: '2026-11-15T08:00:00Z',
    },
  ],
  lastActiveLesson: {
    courseId: 'fsc-physics-optics',
    lessonId: 'phys-1',
  },
  studyMinutesTotal: 145,
  savedMaterialIds: ['mat-phys-1'],
};

function loadInitialState(): StudyHubState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyHubState>;
    return {
      completedLessons: parsed.completedLessons ?? DEFAULT_STATE.completedLessons,
      favoriteCourseIds: parsed.favoriteCourseIds ?? DEFAULT_STATE.favoriteCourseIds,
      quizResults: parsed.quizResults ?? DEFAULT_STATE.quizResults,
      goals: parsed.goals ?? DEFAULT_STATE.goals,
      lastActiveLesson: parsed.lastActiveLesson ?? DEFAULT_STATE.lastActiveLesson,
      studyMinutesTotal:
        typeof parsed.studyMinutesTotal === 'number'
          ? parsed.studyMinutesTotal
          : DEFAULT_STATE.studyMinutesTotal,
      savedMaterialIds: parsed.savedMaterialIds ?? DEFAULT_STATE.savedMaterialIds,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useStudyHubState() {
  const [state, setState] = useState<StudyHubState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  const toggleFavoriteCourse = useCallback((courseId: string) => {
    setState((prev) => {
      const exists = prev.favoriteCourseIds.includes(courseId);
      return {
        ...prev,
        favoriteCourseIds: exists
          ? prev.favoriteCourseIds.filter((id) => id !== courseId)
          : [...prev.favoriteCourseIds, courseId],
      };
    });
  }, []);

  const toggleLessonComplete = useCallback((courseId: string, lessonId: string) => {
    setState((prev) => {
      const current = prev.completedLessons[courseId] ?? [];
      const exists = current.includes(lessonId);
      const updated = exists
        ? current.filter((id) => id !== lessonId)
        : [...current, lessonId];
      return {
        ...prev,
        completedLessons: {
          ...prev.completedLessons,
          [courseId]: updated,
        },
        studyMinutesTotal: exists
          ? prev.studyMinutesTotal
          : prev.studyMinutesTotal + 15,
      };
    });
  }, []);

  const setActiveLesson = useCallback((courseId: string, lessonId: string) => {
    setState((prev) => ({
      ...prev,
      lastActiveLesson: { courseId, lessonId },
    }));
  }, []);

  const saveQuizResult = useCallback((courseId: string, result: QuizAttempt) => {
    setState((prev) => {
      const previous = prev.quizResults[courseId];
      const keepBest =
        previous && previous.score > result.score
          ? {
              ...result,
              score: previous.score,
            }
          : result;
      return {
        ...prev,
        quizResults: {
          ...prev.quizResults,
          [courseId]: keepBest,
        },
        studyMinutesTotal: prev.studyMinutesTotal + 10,
      };
    });
  }, []);

  const toggleSavedMaterial = useCallback((materialId: string) => {
    setState((prev) => {
      const exists = prev.savedMaterialIds.includes(materialId);
      return {
        ...prev,
        savedMaterialIds: exists
          ? prev.savedMaterialIds.filter((id) => id !== materialId)
          : [...prev.savedMaterialIds, materialId],
      };
    });
  }, []);

  const addGoal = useCallback(
    (goal: Omit<LearningGoal, 'id' | 'createdAt' | 'completed'>) => {
      const newGoal: LearningGoal = {
        ...goal,
        id: `goal-${Date.now()}`,
        completed: goal.progressPercent >= 100,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        goals: [newGoal, ...prev.goals],
      }));
    },
    []
  );

  const updateGoalProgress = useCallback((goalId: string, progressPercent: number) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id === goalId
          ? {
              ...g,
              progressPercent,
              completed: progressPercent >= 100,
            }
          : g
      ),
    }));
  }, []);

  const toggleGoalCompleted = useCallback((goalId: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id === goalId
          ? {
              ...g,
              completed: !g.completed,
              progressPercent: !g.completed ? 100 : Math.min(g.progressPercent, 75),
            }
          : g
      ),
    }));
  }, []);

  const deleteGoal = useCallback((goalId: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== goalId),
    }));
  }, []);

  return {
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
  };
}
