
export type Tool = 'script-writer' | 'idea-generator' | 'optimizer';

export interface Idea {
  title: string;
  description: string;
  magicScore: number;
}

export interface OptimizationResult {
  title: string;
  description: string;
  tags: string[];
}
