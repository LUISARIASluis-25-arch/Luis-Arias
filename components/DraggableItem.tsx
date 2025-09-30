import React from 'react';

interface DraggableItemProps {
  name: string;
  onDrop: (name: string) => void;
}

const DraggableItem: React.FC<DraggableItemProps> = ({ name, onDrop }) => {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('text/plain', name);
    e.currentTarget.style.opacity = '0.5';
  };
  
  const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
      e.currentTarget.style.opacity = '1';
  }
  
  const handleClick = () => {
    onDrop(name);
  }

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={handleClick}
      className="bg-white/80 py-2 px-4 rounded-lg shadow-md cursor-grab active:cursor-grabbing hover:shadow-lg border border-amber-200/80 transition-all transform hover:-translate-y-1 text-stone-700 font-medium"
      title={`Arrastrar o hacer clic en "${name}"`}
    >
      {name}
    </div>
  );
};

export default DraggableItem;