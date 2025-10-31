
import React, { useMemo } from 'react';
import { Habit } from '../types';
import { ChartBarIcon, FireIcon } from './icons';

interface StatsProps {
  habits: Habit[];
}

const getTodayDateString = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
};

export const Stats: React.FC<StatsProps> = ({ habits }) => {
  const { totalHabits, completedToday, overallCompletionPercentage } = useMemo(() => {
    const todayStr = getTodayDateString();
    const totalHabits = habits.length;
    if (totalHabits === 0) {
      return { totalHabits: 0, completedToday: 0, overallCompletionPercentage: 0 };
    }

    const completedToday = habits.filter(h => h.completedDates.includes(todayStr)).length;
    
    const totalPossibleCompletions = habits.reduce((acc, habit) => {
        if(habit.completedDates.length > 0) {
            const firstDate = new Date(habit.completedDates.sort()[0]);
            const today = new Date();
            const diffTime = Math.abs(today.getTime() - firstDate.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
            return acc + diffDays;
        }
        return acc;
    }, 0);
    
    const totalActualCompletions = habits.reduce((acc, habit) => acc + habit.completedDates.length, 0);

    const overallCompletionPercentage = totalPossibleCompletions > 0 
      ? Math.round((totalActualCompletions / totalPossibleCompletions) * 100)
      : 0;

    return { totalHabits, completedToday, overallCompletionPercentage };
  }, [habits]);

  if(habits.length === 0) return null;

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-2xl ring-1 ring-black/5">
      <h2 className="text-xl font-bold text-cyan-600 mb-4">Your Progress Today</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        <div className="bg-gray-200/50 p-4 rounded-lg">
          <p className="text-sm text-gray-500">Habits Tracked</p>
          <p className="text-3xl font-bold text-gray-900">{totalHabits}</p>
        </div>
        <div className="bg-gray-200/50 p-4 rounded-lg">
          <p className="text-sm text-gray-500">Completed Today</p>
          <p className="text-3xl font-bold text-green-500">{completedToday} / {totalHabits}</p>
        </div>
        <div className="bg-gray-200/50 p-4 rounded-lg">
          <p className="text-sm text-gray-500">Overall Success</p>
          <p className="text-3xl font-bold text-amber-500">{overallCompletionPercentage}%</p>
        </div>
      </div>
    </div>
  );
};