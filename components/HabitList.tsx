
import React from 'react';
import { Habit } from '../types';
import { HabitItem } from './HabitItem';

interface HabitListProps {
  habits: Habit[];
  onDeleteHabit: (id: number) => void;
  onToggleHabit: (id: number, date: string) => void;
}

export const HabitList: React.FC<HabitListProps> = ({ habits, onDeleteHabit, onToggleHabit }) => {
  if (habits.length === 0) {
    return (
      <div className="text-center bg-white/80 rounded-xl p-8 text-gray-500">
        <p className="text-lg">No habits yet. Add one to get started!</p>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      {habits.map(habit => (
        <HabitItem
          key={habit.id}
          habit={habit}
          onDelete={onDeleteHabit}
          onToggle={onToggleHabit}
        />
      ))}
    </div>
  );
};