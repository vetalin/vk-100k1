export interface Answer {
  text: string;
  percent: number;
}

export interface Question {
  id: number;
  text: string;
  category: string;
  answers: Answer[];
}

export type Screen = 'start' | 'game' | 'result';
