
export enum GameMode {
  ARCADE = 'ARCADE', // Falling words
  PRACTICE = 'PRACTICE' // Long sentences
}

export interface WordItem {
  id: string;
  text: string;
  x: number;
  y: number;
  speed: number;
}

export interface GameStats {
  cpm: number;
  accuracy: number;
  score: number;
  level: number;
  completedCount: number;
}

export type ThemeType = 'PROVERB' | 'LITERATURE' | 'DAILY' | 'TECH' | 'FUNNY';

export const THEME_LABELS: Record<ThemeType, string> = {
  PROVERB: '속담과 명언',
  LITERATURE: '한국 문학',
  DAILY: '일상 대화',
  TECH: 'IT 및 기술',
  FUNNY: '재치 있는 문장'
};
