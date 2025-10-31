
import React, { useMemo } from 'react';
import { Habit } from '../types';
import { FireIcon, TrashIcon, CheckIcon } from './icons';

interface HabitItemProps {
  habit: Habit;
  onDelete: (id: number) => void;
  onToggle: (id: number, date: string) => void;
}

const getTodayDateString = () => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

const calculateStreak = (completedDates: string[]): number => {
  if (completedDates.length === 0) return 0;

  const sortedDates = [...completedDates].sort().reverse();
  const dateSet = new Set(sortedDates);
  
  let streak = 0;
  let currentDate = new Date();
  
  // Check if today is completed. If not, start from yesterday.
  if (!dateSet.has(currentDate.toISOString().split('T')[0])) {
      currentDate.setDate(currentDate.getDate() - 1);
  }

  while (dateSet.has(currentDate.toISOString().split('T')[0])) {
    streak++;
    currentDate.setDate(currentDate.getDate() - 1);
  }

  return streak;
};

export const HabitItem: React.FC<HabitItemProps> = ({ habit, onDelete, onToggle }) => {
  const todayStr = getTodayDateString();
  const isCompletedToday = habit.completedDates.includes(todayStr);

  const streak = useMemo(() => calculateStreak(habit.completedDates), [habit.completedDates]);

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 flex items-center justify-between gap-4 transition-all duration-300 hover:bg-gray-50/80 ring-1 ring-black/5 shadow-lg">
      <div className="flex items-center gap-4">
        <button
          onClick={() => onToggle(habit.id, todayStr)}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 border-2 ${
            isCompletedToday
              ? 'bg-green-500 border-green-400 text-white shadow-lg shadow-green-500/30'
              : 'bg-gray-200 border-gray-300 text-gray-500 hover:bg-gray-300'
          }`}
          aria-label={isCompletedToday ? `Mark ${habit.name} as not completed` : `Mark ${habit.name} as completed`}
        >
          <CheckIcon />
        </button>
        <div>
          <p className="font-semibold text-lg text-gray-800">{habit.name}</p>
          <div className="flex items-center gap-2 text-sm text-amber-500">
            <FireIcon />
            <span>{streak} Day Streak</span>
          </div>
        </div>
      </div>
      <button
        onClick={() => onDelete(habit.id)}
        className="text-gray-500 hover:text-red-500 transition-colors duration-200 p-2 rounded-full hover:bg-gray-200"
        aria-label={`Delete habit ${habit.name}`}
      >
        <TrashIcon />
      </button>
    </div>
  );
};