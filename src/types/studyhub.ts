export type LearnerLevel =
  | 'School'
  | 'College'
  | 'University'
  | 'Professional Skills';

export type SubjectArea =
  | 'Physics'
  | 'Mathematics'
  | 'Computing'
  | 'Chemistry'
  | 'Career Skills';

export type NavigationTab =
  | 'explore'
  | 'tracks'
  | 'learning'
  | 'quizzes'
  | 'goals';

export type LectureVisualTheme =
  | 'optics'
  | 'calculus'
  | 'python'
  | 'algebra'
  | 'communication'
  | 'chemistry';

export interface LectureChapter {
  timeLabel: string;
  seconds: number;
  topic: string;
  boardFormula: string;
  caption: string;
}

export interface Lesson {
  id: string;
  moduleTitle: string;
  title: string;
  duration: string;
  durationSeconds: number;
  summary: string;
  keyTakeaways: string[];
  visualTheme: LectureVisualTheme;
  chapters: LectureChapter[];
}

export interface StudyMaterial {
  id: string;
  title: string;
  format: string;
  pagesOrSize: string;
  category: 'Formula Sheet' | 'Lecture Notes' | 'Practice Set' | 'Reference Guide';
  summary: string;
  content: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  subject: SubjectArea;
  level: LearnerLevel;
  curriculumLabel: string;
  instructor: string;
  instructorRole: string;
  city: string;
  totalDuration: string;
  enrolledCount: string;
  thumbnail: string;
  description: string;
  lessons: Lesson[];
  materials: StudyMaterial[];
  quiz: QuizQuestion[];
}

export interface SkillProgram {
  id: string;
  title: string;
  audience: string;
  duration: string;
  pace: string;
  summary: string;
  outcomes: string[];
  featuredCourseIds: string[];
}

export interface StudentTestimonial {
  id: string;
  name: string;
  role: string;
  institution: string;
  city: string;
  quote: string;
  outcome: string;
}

export interface LearningGoal {
  id: string;
  title: string;
  category: 'Exam Prep' | 'Skill Building' | 'Course Completion' | 'Weekly Habit';
  linkedCourseId?: string;
  targetDate: string;
  progressPercent: number;
  completed: boolean;
  createdAt: string;
}

export interface QuizAttempt {
  score: number;
  total: number;
  lastAttemptAt: string;
  answers: Record<string, number>;
}

export interface StudyHubState {
  completedLessons: Record<string, string[]>;
  favoriteCourseIds: string[];
  quizResults: Record<string, QuizAttempt>;
  goals: LearningGoal[];
  lastActiveLesson: {
    courseId: string;
    lessonId: string;
  };
  studyMinutesTotal: number;
  savedMaterialIds: string[];
}
