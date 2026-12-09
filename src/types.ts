export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface QuizQuestion {
  lessonTag: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  optionExplanations: string[];
}

export type WorkspaceFocus = 'chat' | 'practice' | 'formulas';
export type QuizDifficulty = 'basic' | 'advanced';
