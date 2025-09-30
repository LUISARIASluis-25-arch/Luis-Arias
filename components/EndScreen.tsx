import React from 'react';

interface EndScreenProps {
  score: number;
  onRestart: () => void;
}

const EndScreen: React.FC<EndScreenProps> = ({ score, onRestart }) => {
  return (
    <div className="text-center card-glass shadow-2xl rounded-3xl p-8 md:p-12">
      <h2 className="font-brand text-5xl md:text-7xl text-red-600 text-shadow">¡Juego Terminado!</h2>
      <p className="mt-4 text-2xl text-stone-700">Tu puntuación final es:</p>
      <p className="my-4 text-7xl font-bold text-amber-600 drop-shadow-md">{score}</p>
      <p className="text-lg text-stone-600">¡No te rindas! Cada gran chef empezó quemando algo de comida. ¡Inténtalo de nuevo!</p>
      <button
        onClick={onRestart}
        className="mt-8 group inline-flex items-center justify-center gap-3 bg-gradient-to-br from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-4 px-12 rounded-full text-xl transform hover:scale-105 transition-transform duration-300 ease-out shadow-lg hover:shadow-xl"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transition-transform group-hover:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M4 4l16 16" />
        </svg>
        <span>Jugar de Nuevo</span>
      </button>
    </div>
  );
};

export default EndScreen;