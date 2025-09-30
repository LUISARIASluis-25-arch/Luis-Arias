import React, { useState, useEffect, useMemo } from 'react';
import { Recipe, GameStage } from '../types';
import DraggableItem from './DraggableItem';
import DropZone from './DropZone';
import FeedbackPopup from './FeedbackPopup';

interface GameScreenProps {
  recipe: Recipe;
  level: number;
  score: number;
  lives: number;
  onLevelSuccess: () => void;
  onIncorrectAttempt: () => void;
}

const HeartIcon: React.FC<{filled: boolean}> = ({ filled }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`w-8 h-8 transition-all duration-300 transform ${filled ? 'text-red-500 scale-100' : 'text-slate-300 scale-90'}`}>
        <path fillRule="evenodd" d="M6.32 2.577a4.95 4.95 0 017.36 0l.32.32.32-.32A4.95 4.95 0 0117.68 2.577a4.95 4.95 0 010 7.36l-5.68 5.68a.75.75 0 01-1.06 0l-5.68-5.68a4.95 4.95 0 010-7.36z" clipRule="evenodd" />
    </svg>
);


const GameScreen: React.FC<GameScreenProps> = ({ recipe, level, score, lives, onLevelSuccess, onIncorrectAttempt }) => {
  const [stage, setStage] = useState<GameStage>(GameStage.IngredientSelection);
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [selectedSteps, setSelectedSteps] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ message: string; isCorrect: boolean } | null>(null);

  const allIngredients = useMemo(() => 
    [...recipe.ingredients.correct, ...recipe.ingredients.distractors].sort(() => Math.random() - 0.5),
  [recipe]);

  const allSteps = useMemo(() => 
    [...recipe.steps.correct, ...recipe.steps.distractors].sort(() => Math.random() - 0.5),
  [recipe]);

  useEffect(() => {
    // Reset state when a new recipe (level) is loaded
    setStage(GameStage.IngredientSelection);
    setSelectedIngredients([]);
    setSelectedSteps([]);
    setFeedback(null);
  }, [recipe]);

  const handleDropIngredient = (item: string) => {
    if (!selectedIngredients.includes(item)) {
      setSelectedIngredients(prev => [...prev, item]);
    }
  };
  
  const handleRemoveIngredient = (item: string) => {
     setSelectedIngredients(prev => prev.filter(i => i !== item));
  };
  
  const handleDropStep = (item: string) => {
    if (!selectedSteps.includes(item)) {
      setSelectedSteps(prev => [...prev, item]);
    }
  };

  const handleRemoveStep = (item: string) => {
      setSelectedSteps(prev => prev.filter(s => s !== item));
  };


  const checkIngredients = () => {
    const correctSet = new Set(recipe.ingredients.correct);
    const selectedSet = new Set(selectedIngredients);

    if (selectedSet.size !== correctSet.size) {
      handleIncorrect();
      return;
    }

    for (const item of selectedSet) {
      if (!correctSet.has(item)) {
        handleIncorrect();
        return;
      }
    }
    
    handleCorrect("¡Ingredientes correctos! Ahora, ¡a cocinar!", () => setStage(GameStage.StepSelection));
  };

  const checkSteps = () => {
    if (selectedSteps.length !== recipe.steps.correct.length) {
      handleIncorrect();
      return;
    }
    for (let i = 0; i < selectedSteps.length; i++) {
      if (selectedSteps[i] !== recipe.steps.correct[i]) {
        handleIncorrect();
        return;
      }
    }

    handleCorrect("¡Receta completada a la perfección!", () => {
        setStage(GameStage.Completed);
        setTimeout(onLevelSuccess, 1500);
    });
  };

  const handleIncorrect = () => {
    onIncorrectAttempt();
    setFeedback({ message: '¡Oh no! Algo no está bien. Intenta de nuevo.', isCorrect: false });
  };
  
  const handleCorrect = (message: string, nextAction: () => void) => {
    setFeedback({ message, isCorrect: true });
    setTimeout(nextAction, 1500);
  };

  const ProgressTracker = () => {
    const isIngredientStage = stage === GameStage.IngredientSelection;
    return (
        <div className="w-full max-w-md mx-auto mb-6">
            <div className="flex justify-between items-center text-sm font-semibold text-stone-600">
                <span className={`transition-colors ${isIngredientStage ? 'text-amber-600' : ''}`}>1. Ingredientes</span>
                <span className={`transition-colors ${!isIngredientStage ? 'text-amber-600' : ''}`}>2. Preparación</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2.5 mt-2">
                <div 
                    className="bg-amber-500 h-2.5 rounded-full transition-all duration-500 ease-out" 
                    style={{ width: isIngredientStage ? '25%' : '75%' }}
                ></div>
            </div>
        </div>
    );
  };


  const renderStage = () => {
    const isIngredientStage = stage === GameStage.IngredientSelection;
    const title = isIngredientStage ? "Arrastra los Ingredientes Correctos" : "Arrastra los Pasos en el Orden Correcto";
    const availableItems = isIngredientStage ? allIngredients.filter(i => !selectedIngredients.includes(i)) : allSteps.filter(s => !selectedSteps.includes(s));
    const selectedItems = isIngredientStage ? selectedIngredients : selectedSteps;
    const handleDrop = isIngredientStage ? handleDropIngredient : handleDropStep;
    const handleRemove = isIngredientStage ? handleRemoveIngredient : handleRemoveStep;
    const handleSubmit = isIngredientStage ? checkIngredients : checkSteps;
    const dropZonePrompt = isIngredientStage ? 'Tu canasta de ingredientes' : 'Tu hoja de preparación';


    return (
      <div className="mt-6">
        <h3 className="text-2xl font-bold text-center text-amber-800 mb-4">{title}</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Available Items */}
          <div className="bg-amber-100/50 p-4 rounded-lg shadow-inner">
            <h4 className="font-semibold mb-3 text-stone-700 text-center">Ingredientes / Pasos Disponibles</h4>
             <div className="flex flex-wrap justify-center gap-3 min-h-[100px] p-2">
                {availableItems.map(item => <DraggableItem key={item} name={item} onDrop={handleDrop} />)}
             </div>
          </div>

          {/* Selected Items */}
          <DropZone onDrop={handleDrop} prompt={dropZonePrompt}>
            {selectedItems.map((item, index) => (
                <div key={item} className="flex items-center bg-white p-2 rounded-lg shadow-sm animate-item-pop-in">
                    {isIngredientStage ? null : <span className="text-lg font-bold text-amber-600 mr-3">{index + 1}.</span>}
                    <span className="flex-grow text-stone-700">{item}</span>
                    <button onClick={() => handleRemove(item)} className="text-red-400 hover:text-red-600 ml-2 p-1 rounded-full hover:bg-red-100 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>
            ))}
          </DropZone>
        </div>
        <div className="text-center mt-8">
            <button onClick={handleSubmit} className="bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-10 rounded-full text-lg shadow-md transition-transform transform hover:scale-105">
                ¡Verificar {isIngredientStage ? "Ingredientes" : "Pasos"}!
            </button>
        </div>
      </div>
    );
  };
  

  return (
    <div className="card-glass p-4 sm:p-6 rounded-3xl shadow-xl w-full">
      {feedback && <FeedbackPopup message={feedback.message} isCorrect={feedback.isCorrect} onClose={() => setFeedback(null)} />}
      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-center mb-4 pb-4 border-b-2 border-white/50">
        <div className='text-center sm:text-left'>
          <h1 className="text-3xl font-bold text-amber-800 text-shadow">Nivel: {level}</h1>
          <p className="text-stone-600 text-lg">Puntuación: <span className="font-semibold text-stone-800">{score}</span></p>
        </div>
        <div className="flex items-center gap-2 mt-2 sm:mt-0">
          <span className="text-xl font-semibold text-red-500 drop-shadow">Vidas:</span>
          <div className="flex">
            {[...Array(3)].map((_, i) => <HeartIcon key={i} filled={i < lives} />)}
          </div>
        </div>
      </header>

      {/* Recipe Info */}
      <div className="text-center mb-4">
        <h2 className="font-brand text-5xl text-amber-700 text-shadow">{recipe.recipeName}</h2>
        <p className="text-stone-600 mt-2 max-w-3xl mx-auto">{recipe.description}</p>
      </div>

      <ProgressTracker />

      {renderStage()}
    </div>
  );
};

export default GameScreen;