export interface Recipe {
  recipeName: string;
  description: string;
  ingredients: {
    correct: string[];
    distractors: string[];
  };
  steps: {
    correct: string[];
    distractors: string[];
  };
}

export enum GameState {
  Start = 'START',
  Loading = 'LOADING',
  Playing = 'PLAYING',
  GameOver = 'GAME_OVER',
}

export enum GameDifficulty {
  Easy = 'fácil',
  Medium = 'media',
  Hard = 'difícil',
}

export enum GameStage {
    IngredientSelection = 'INGREDIENT_SELECTION',
    StepSelection = 'STEP_SELECTION',
    Completed = 'COMPLETED',
}
