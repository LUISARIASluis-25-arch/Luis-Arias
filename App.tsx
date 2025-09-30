import React, { useState, useCallback, useEffect } from 'react';
import { GameState, Recipe, GameDifficulty } from './types';
import { INITIAL_LIVES } from './constants';
import { generateRecipeChallenge } from './services/geminiService';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import EndScreen from './components/EndScreen';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Start);
  const [level, setLevel] = useState<number>(1);
  const [score, setScore] = useState<number>(0);
  const [lives, setLives] = useState<number>(INITIAL_LIVES);
  const [currentRecipe, setCurrentRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const getDifficulty = (currentLevel: number): GameDifficulty => {
    if (currentLevel <= 2) return GameDifficulty.Easy;
    if (currentLevel <= 5) return GameDifficulty.Medium;
    return GameDifficulty.Hard;
  };

  const startGame = useCallback(async () => {
    setGameState(GameState.Loading);
    setIsLoading(true);
    setError(null);
    try {
      const difficulty = getDifficulty(level);
      const recipe = await generateRecipeChallenge(difficulty);
      setCurrentRecipe(recipe);
      setGameState(GameState.Playing);
    } catch (err) {
      setError('No se pudo cargar un nuevo desafío. Por favor, intenta de nuevo.');
      console.error(err);
      setGameState(GameState.Start);
    } finally {
      setIsLoading(false);
    }
  }, [level]);

  const handleLevelSuccess = () => {
    setScore(prev => prev + 100 * level);
    setLevel(prev => prev + 1);
    // Automatically start the next level
    setGameState(GameState.Loading);
  };
  
  useEffect(() => {
    if (gameState === GameState.Loading && level > 1) {
      const timer = setTimeout(() => {
        startGame();
      }, 2000); // 2 second delay to show success message
      return () => clearTimeout(timer);
    }
  }, [gameState, level, startGame]);


  const handleIncorrectAttempt = () => {
    setLives(prev => {
      const newLives = prev - 1;
      if (newLives <= 0) {
        setGameState(GameState.GameOver);
      }
      return newLives;
    });
  };

  const restartGame = () => {
    setGameState(GameState.Start);
    setLevel(1);
    setScore(0);
    setLives(INITIAL_LIVES);
    setCurrentRecipe(null);
    setError(null);
  };

  const renderContent = () => {
    if (isLoading || gameState === GameState.Loading) {
      return <LoadingSpinner message={level > 1 ? `¡Nivel ${level - 1} completado! Cargando siguiente desafío...` : 'Preparando tu primer desafío...'} />;
    }

    switch (gameState) {
      case GameState.Start:
        return <StartScreen onStart={startGame} error={error} />;
      case GameState.Playing:
        return currentRecipe ? (
          <GameScreen
            recipe={currentRecipe}
            level={level}
            score={score}
            lives={lives}
            onLevelSuccess={handleLevelSuccess}
            onIncorrectAttempt={handleIncorrectAttempt}
          />
        ) : (
          <LoadingSpinner message="Cargando receta..." />
        );
      case GameState.GameOver:
        return <EndScreen score={score} onRestart={restartGame} />;
      default:
        return <StartScreen onStart={startGame} error={error} />;
    }
  };

  return (
    <div className="min-h-screen text-stone-800 flex flex-col items-center justify-center p-4 selection:bg-amber-300">
      <main className="w-full max-w-5xl mx-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;