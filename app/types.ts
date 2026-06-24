// TypeScript Type Definitions for TechLearn Hub
// Place in: app/types/index.ts

export interface User {
  _id: string;
  email: string;
  password?: string; // Only in requests
  name: string;
  avatar?: string;
  role: 'student' | 'admin';
  verified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Course {
  _id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  lessons: string[]; // Lesson IDs
  videoCount: number;
  duration: string;
  category: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Lesson {
  _id: string;
  courseId: string;
  title: string;
  slug: string;
  content: string; // HTML content
  codeExamples?: string[];
  order: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Video {
  _id: string;
  courseId: string;
  lessonId?: string;
  title: string;
  youtubeId: string;
  description?: string;
  duration: string;
  order: number;
  thumbnail?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Progress {
  _id: string;
  userId: string;
  lessonId: string;
  completed: boolean;
  watchedVideos: string[]; // Video IDs
  completedDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Bookmark {
  _id: string;
  userId: string;
  lessonId: string;
  createdAt: Date;
}

export interface Note {
  _id: string;
  userId: string;
  lessonId: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Comment {
  _id: string;
  userId: string;
  lessonId: string;
  content: string;
  likes: number;
  replies: string[]; // Comment IDs
  createdAt: Date;
  updatedAt: Date;
}

export interface TokenPayload {
  userId: string;
  email: string;
  role: 'student' | 'admin';
}

export interface APIResponse<T = any> {
  success: boolean;
  message?: string;
  error?: string;
  data?: T;
  code?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pages: number;
}

export interface CodeExample {
  title: string;
  code: string;
  language: string;
}

export interface SearchResult {
  courses: Course[];
  lessons: Lesson[];
  total: number;
}

export interface UserProgress {
  totalLessons: number;
  completedLessons: number;
  progressPercentage: number;
  courses: CourseProgress[];
}

export interface CourseProgress {
  courseId: string;
  title: string;
  completedLessons: number;
  totalLessons: number;
  progress: number;
}

// UI Component Props
export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  className?: string;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export interface InputProps {
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success';
}

export interface AlertProps {
  type?: 'success' | 'error' | 'warning' | 'info';
  message: string;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export interface TabsProps {
  tabs: Array<{
    label: string;
    content: React.ReactNode;
  }>;
  defaultTab?: number;
}

// API Request/Response Types
export interface SignupRequest {
  email: string;
  password: string;
  name: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupResponse {
  success: boolean;
  message: string;
  token: string;
  user: Omit<User, 'password'>;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  user: Omit<User, 'password'>;
}

export interface CreateCourseRequest {
  title: string;
  slug: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  duration?: string;
  thumbnail?: string;
}

export interface CreateLessonRequest {
  courseId: string;
  title: string;
  slug: string;
  content: string;
  order: number;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  codeExamples?: string[];
  duration?: string;
}

export interface SearchRequest {
  q: string;
  type?: 'all' | 'course' | 'lesson';
  difficulty?: 'all' | 'beginner' | 'intermediate' | 'advanced';
  page?: number;
  limit?: number;
}

// Context/State Types
export interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  signup: (data: SignupRequest) => Promise<void>;
  login: (data: LoginRequest) => Promise<void>;
  logout: () => void;
}

export interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}

// Hook Types
export interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

// Constants
export const DIFFICULTY_LEVELS = ['beginner', 'intermediate', 'advanced'] as const;
export const USER_ROLES = ['student', 'admin'] as const;
export const LANGUAGES = [
  'HTML',
  'CSS',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Java',
  'Python',
  'C++',
  'SQL',
  'Git',
  'DSA',
  'Machine Learning',
] as const;

// Error Types
export class AppError extends Error {
  constructor(
    public code: string,
    public message: string,
    public statusCode: number = 500
  ) {
    super(message);
  }
}

export const ErrorCodes = {
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  DUPLICATE_ENTRY: 'DUPLICATE_ENTRY',
  SERVER_ERROR: 'SERVER_ERROR',
} as const;
