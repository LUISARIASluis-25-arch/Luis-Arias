import React, { useEffect } from 'react';

interface FeedbackPopupProps {
  message: string;
  isCorrect: boolean;
  onClose: () => void;
}

const CorrectIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const IncorrectIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


const FeedbackPopup: React.FC<FeedbackPopupProps> = ({ message, isCorrect, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 2000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = isCorrect ? 'bg-emerald-500' : 'bg-rose-500';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`flex flex-col items-center p-8 rounded-2xl shadow-2xl text-white transform scale-100 transition-transform animate-popup-in ${bgColor}`}>
        <div className="transform scale-100 group-hover:scale-110 transition-transform animate-icon-in">
          {isCorrect ? <CorrectIcon/> : <IncorrectIcon/>}
        </div>
        <p className="mt-4 text-2xl font-bold text-center">{message}</p>
      </div>
      <style>{`
        @keyframes popup-in {
          0% { transform: scale(0.5); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-popup-in {
          animation: popup-in 0.3s ease-out forwards;
        }
        @keyframes icon-in {
            0% { transform: scale(0); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
        }
        .animate-icon-in {
            animation: icon-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default FeedbackPopup;