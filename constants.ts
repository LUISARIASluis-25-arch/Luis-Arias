import { GameDifficulty } from "./types";

export const INITIAL_LIVES: number = 3;

export const DIFFICULTY_SETTINGS: Record<GameDifficulty, { ingredients: number; steps: number; distractors: number }> = {
    [GameDifficulty.Easy]: { ingredients: 3, steps: 3, distractors: 3 },
    [GameDifficulty.Medium]: { ingredients: 5, steps: 4, distractors: 4 },
    [GameDifficulty.Hard]: { ingredients: 7, steps: 5, distractors: 5 },
};
