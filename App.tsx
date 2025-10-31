
import React, { useState, useEffect, useCallback } from 'react';
import { Habit } from './types';
import { HabitInput } from './components/HabitInput';
import { HabitList } from './components/HabitList';
import { MotivationalQuote } from './components/MotivationalQuote';
import { getMotivationalQuote } from './services/geminiService';
import { Header } from './components/Header';
import { Stats } from './components/Stats';

const App: React.FC = () => {
  const [habits, setHabits] = useState<Habit[]>(() => {
    try {
      const savedHabits = localStorage.getItem('habits');
      return savedHabits ? JSON.parse(savedHabits) : [];
    } catch (error) {
      console.error('Error reading habits from localStorage', error);
      return [];
    }
  });

  const [quote, setQuote] = useState<string>('');
  const [isQuoteLoading, setIsQuoteLoading] = useState<boolean>(true);

  useEffect(() => {
    try {
      localStorage.setItem('habits', JSON.stringify(habits));
    } catch (error) {
      console.error('Error saving habits to localStorage', error);
    }
  }, [habits]);

  const fetchQuote = useCallback(async () => {
    setIsQuoteLoading(true);
    try {
      const newQuote = await getMotivationalQuote();
      setQuote(newQuote);
    } catch (error) {
      console.error('Failed to fetch motivational quote:', error);
      setQuote('Keep pushing forward, one step at a time. You got this!');
    } finally {
      setIsQuoteLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuote();
  }, [fetchQuote]);

  const addHabit = (name: string) => {
    if (name.trim() === '') return;
    const newHabit: Habit = {
      id: Date.now(),
      name: name.trim(),
      completedDates: [],
    };
    setHabits(prevHabits => [...prevHabits, newHabit]);
  };

  const deleteHabit = (id: number) => {
    setHabits(prevHabits => prevHabits.filter(habit => habit.id !== id));
  };

  const toggleHabitCompletion = (id: number, date: string) => {
    setHabits(prevHabits =>
      prevHabits.map(habit => {
        if (habit.id === id) {
          const completedDates = habit.completedDates.includes(date)
            ? habit.completedDates.filter(d => d !== date)
            : [...habit.completedDates, date];
          return { ...habit, completedDates };
        }
        return habit;
      })
    );
  };

  return (
    <div className="min-h-screen font-sans flex flex-col items-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-2xl mx-auto">
        <Header />
        <main className="mt-8 space-y-8">
          <MotivationalQuote quote={quote} isLoading={isQuoteLoading} onNewQuote={fetchQuote} />
          <Stats habits={habits} />
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-2xl ring-1 ring-black/5">
            <h2 className="text-xl font-bold text-cyan-600 mb-4">Add a New Habit</h2>
            <HabitInput onAddHabit={addHabit} />
          </div>
          <HabitList
            habits={habits}
            onDeleteHabit={deleteHabit}
            onToggleHabit={toggleHabitCompletion}
          />
        </main>
      </div>
    </div>
  );
};

export default App;