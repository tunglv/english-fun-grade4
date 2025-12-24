
export enum Difficulty {
  EASY = 'EASY',
  MEDIUM = 'MEDIUM',
  HARD = 'HARD'
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Unit {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  topics: string[];
}

export interface QuizResult {
  score: number;
  total: number;
  answers: {
    questionId: string;
    selectedOption: number;
    isCorrect: boolean;
  }[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
