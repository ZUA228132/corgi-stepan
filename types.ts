export interface Recipe {
  id?: string;
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  prepTime: string;
  servings: number;
  difficulty: 'Легко' | 'Средне' | 'Сложно' | 'Эксперт';
  calories?: number;
  tags: string[];
  imageUrl?: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface CorgiFact {
  fact: string;
  mood: string;
}