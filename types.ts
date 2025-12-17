export enum ViewState {
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  QUIZ = 'QUIZ',
}

export interface UserStats {
  hearts: number;
  gems: number;
  streak: number;
  xp: number;
}

export interface LessonNode {
  id: string;
  title: string;
  status: 'locked' | 'active' | 'completed';
  icon: string; // Emoji or icon name
  stars: number; // 0-3
  totalStars: number;
  position: 'center' | 'left' | 'right'; // For the winding path look
}

export interface QuizQuestion {
  id: string;
  type: 'fill-blank' | 'assemble' | 'multiple-choice';
  prompt: string;
  poemLine?: string; // The line of poetry relevant to the question
  options: string[];
  correctAnswer: string | string[];
  explanation?: string;
}

export interface Poem {
  title: string;
  author: string;
  content: string[];
  translation: string;
}

export interface LeaderboardUser {
  name: string;
  xp: number;
  avatar: string;
  isCurrentUser?: boolean;
}