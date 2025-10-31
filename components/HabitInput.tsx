
import React, { useState } from 'react';
import { PlusIcon } from './icons';

interface HabitInputProps {
  onAddHabit: (name: string) => void;
}

export const HabitInput: React.FC<HabitInputProps> = ({ onAddHabit }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddHabit(name);
    setName('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3">
      <input
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="e.g., Read for 15 minutes"
        className="flex-grow bg-gray-200/50 text-gray-800 placeholder-gray-500 border border-gray-300 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300"
      />
      <button
        type="submit"
        disabled={!name.trim()}
        className="flex-shrink-0 bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 flex items-center gap-2 shadow-lg shadow-cyan-500/20 transform hover:scale-105"
      >
        <PlusIcon />
        <span>Add</span>
      </button>
    </form>
  );
};