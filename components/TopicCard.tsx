
import React from 'react';
import { Unit } from '../types';

interface TopicCardProps {
  unit: Unit;
  onSelect: (unit: Unit) => void;
}

const TopicCard: React.FC<TopicCardProps> = ({ unit, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(unit)}
      className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all border-4 border-transparent hover:border-yellow-300 text-left group flex flex-col items-center sm:items-start"
    >
      <div className={`${unit.color} w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-4 group-hover:scale-110 transition-transform`}>
        {unit.icon}
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-1">Unit {unit.id}:</h3>
      <h4 className="text-lg font-semibold text-gray-600 mb-2 leading-tight">{unit.title}</h4>
      <p className="text-sm text-gray-400">{unit.description}</p>
      
      <div className="mt-4 flex flex-wrap gap-2">
        {unit.topics.slice(0, 2).map((topic, idx) => (
          <span key={idx} className="bg-gray-100 text-gray-500 text-xs px-2 py-1 rounded-full">
            {topic}
          </span>
        ))}
      </div>
    </button>
  );
};

export default TopicCard;
