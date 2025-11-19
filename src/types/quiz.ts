export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface UserData {
  firstName: string;
  lastName: string;
}

export interface QuizState {
  currentQuestion: number;
  answers: Record<number, number>;
  timeRemaining: number;
  isCompleted: boolean;
}

export interface QuizResult {
  userData: UserData;
  answers: Record<number, number>;
  score: number;
  totalQuestions: number;
  timeTaken: number;
}
