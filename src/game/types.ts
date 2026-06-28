export type Difficulty = 'easy' | 'normal' | 'hard' | 'expert';

export type Point = {
  row: number;
  col: number;
};

export type Cell = Point & {
  direction: 'up' | 'down' | 'left' | 'right';
  isPath: boolean;
  pathIndex: number;
};

export type PuzzleLevel = {
  id: number;
  size: number;
  difficulty: Difficulty;
  path: Point[];
  cells: Cell[];
  reward: number;
};
