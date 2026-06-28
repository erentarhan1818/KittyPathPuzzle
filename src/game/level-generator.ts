import type { Cell, Difficulty, Point, PuzzleLevel } from '@/src/game/types';

export const TOTAL_LEVELS = 240;

export function getDifficulty(level: number): Difficulty {
  if (level <= 40) return 'easy';
  if (level <= 120) return 'normal';
  if (level <= 200) return 'hard';
  return 'expert';
}

function mulberry32(seed: number) {
  return () => {
    let value = (seed += 0x6d2b79f5);
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function transform(point: Point, size: number, variant: number): Point {
  let { row, col } = point;
  if (variant & 1) col = size - 1 - col;
  if (variant & 2) row = size - 1 - row;
  if (variant & 4) [row, col] = [col, row];
  return { row, col };
}

function directionBetween(from: Point, to: Point): Cell['direction'] {
  if (to.row < from.row) return 'up';
  if (to.row > from.row) return 'down';
  if (to.col < from.col) return 'left';
  return 'right';
}

export function generateLevel(id: number): PuzzleLevel {
  const safeId = Math.min(TOTAL_LEVELS, Math.max(1, id));
  const difficulty = getDifficulty(safeId);
  const size = difficulty === 'easy' ? 4 : difficulty === 'expert' ? 6 : 5;
  const random = mulberry32(safeId * 7919 + 17);
  const snake: Point[] = [];

  for (let row = 0; row < size; row += 1) {
    for (let step = 0; step < size; step += 1) {
      const col = row % 2 === 0 ? step : size - 1 - step;
      snake.push({ row, col });
    }
  }

  const minimum = difficulty === 'easy' ? 7 : difficulty === 'normal' ? 11 : difficulty === 'hard' ? 15 : 20;
  const extra = Math.floor(random() * Math.max(2, size * size - minimum));
  const length = Math.min(size * size, minimum + extra);
  const variant = Math.floor(random() * 8);
  let path = snake.slice(0, length).map((point) => transform(point, size, variant));
  if (safeId % 3 === 0) path = path.reverse();

  const pathLookup = new Map(path.map((point, index) => [`${point.row}:${point.col}`, index]));
  const directions: Cell['direction'][] = ['up', 'right', 'down', 'left'];
  const cells: Cell[] = [];

  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      const pathIndex = pathLookup.get(`${row}:${col}`) ?? -1;
      const direction = pathIndex >= 0 && pathIndex < path.length - 1
        ? directionBetween(path[pathIndex], path[pathIndex + 1])
        : directions[Math.floor(random() * directions.length)];
      cells.push({ row, col, direction, isPath: pathIndex >= 0, pathIndex });
    }
  }

  return {
    id: safeId,
    size,
    difficulty,
    path,
    cells,
    reward: 20 + (difficulty === 'normal' ? 10 : difficulty === 'hard' ? 20 : difficulty === 'expert' ? 35 : 0),
  };
}

export function difficultyRange(difficulty: Difficulty): [number, number] {
  if (difficulty === 'easy') return [1, 40];
  if (difficulty === 'normal') return [41, 120];
  if (difficulty === 'hard') return [121, 200];
  return [201, 240];
}
