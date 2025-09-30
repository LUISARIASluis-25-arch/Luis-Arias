import React from 'react';

interface StartScreenProps {
  onStart: () => void;
  error: string | null;
}

const ChefHatIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12.75 3.375A2.25 2.25 0 0010.5 1.125h-3a2.25 2.25 0 00-2.25 2.25v3.75a.75.75 0 01-1.5 0V3.375A3.75 3.75 0 017.5 0h3a3.75 3.75 0 013.75 3.75v3.75a.75.75 0 01-1.5 0V3.375z" />
        <path fillRule="evenodd" d="M22.5 12c0-5.422-4.22-9.902-9.5-10.456A.75.75 0 0012 2.25v19.5a.75.75 0 00.75.75c5.28 0 9.5-4.478 9.5-9.956zM12 18.75v-12c3.965 0 7.215 2.949 7.456 6.643A.75.75 0 0118.75 12C18.75 12 12 11.25 12 11.25S5.25 12 5.25 12a.75.75 0 01-.706-.807C4.785 7.449 8.035 4.5 12 4.5v14.25z" clipRule="evenodd" />
    </svg>
);

const PlayIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.647c1.295.742 1.295 2.545 0 3.286L7.279 20.99c-1.25.713-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
    </svg>
);


const StartScreen: React.FC<StartScreenProps> = ({ onStart, error }) => {
  return (
    <div className="text-center card-glass shadow-2xl rounded-3xl p-8 md:p-12">
      <div className="flex justify-center items-center gap-4 drop-shadow-lg">
        <ChefHatIcon className="w-16 h-16 text-amber-500" />
        <h1 className="font-brand text-6xl md:text-8xl text-amber-600 text-shadow">Chef Estudiante</h1>
      </div>
      <p className="mt-4 text-lg md:text-xl text-stone-700 max-w-2xl mx-auto">
        ¡Bienvenido a tu aventura culinaria! Demuestra tus habilidades en la cocina, aprende nuevas recetas y conviértete en un maestro chef.
      </p>
      <button
        onClick={onStart}
        className="mt-8 group inline-flex items-center justify-center gap-3 bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-10 rounded-full text-xl transform hover:scale-105 transition-all duration-300 ease-out shadow-lg hover:shadow-xl"
      >
        <PlayIcon className="w-6 h-6 transition-transform group-hover:scale-110" />
        <span>¡Empezar a Cocinar!</span>
      </button>
      {error && <p className="mt-4 text-red-600 bg-red-100 p-3 rounded-lg">{error}</p>}
    </div>
  );
};

export default StartScreen;