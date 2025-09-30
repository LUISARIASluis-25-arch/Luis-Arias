import React from 'react';

interface LoadingSpinnerProps {
    message: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ message }) => {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8 card-glass shadow-2xl rounded-3xl">
            <div className="w-16 h-16 border-8 border-dashed rounded-full animate-spin border-amber-600"></div>
            <p className="mt-6 text-xl font-semibold text-stone-800">{message}</p>
        </div>
    );
};

export default LoadingSpinner;