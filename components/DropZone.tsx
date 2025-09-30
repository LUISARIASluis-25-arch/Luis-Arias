import React, { useState } from 'react';

interface DropZoneProps {
  onDrop: (item: string) => void;
  children: React.ReactNode;
  prompt: string;
}

const DropZone: React.FC<DropZoneProps> = ({ onDrop, children, prompt }) => {
  const [isOver, setIsOver] = useState(false);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOver(true);
  };
  
  const handleDragLeave = () => {
      setIsOver(false);
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const item = e.dataTransfer.getData('text/plain');
    onDrop(item);
    setIsOver(false);
  };

  const hasChildren = React.Children.count(children) > 0;

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`bg-amber-100/50 p-4 rounded-lg shadow-inner min-h-[200px] border-2 border-dashed transition-all duration-300 ${isOver ? 'bg-green-100 border-green-400 scale-105' : 'border-amber-300'}`}
    >
        <h4 className="font-semibold mb-2 text-stone-700 text-center">{prompt}</h4>
        {!hasChildren && (
            <div className="flex items-center justify-center h-full text-stone-400 text-center p-4">
                Arrastra los elementos desde la izquierda o haz clic en ellos para añadirlos aquí.
            </div>
        )}
        <div className="space-y-2 p-2">
            {children}
        </div>
    </div>
  );
};

export default DropZone;