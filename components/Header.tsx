
import React from 'react';

export const Header: React.FC = () => (
  <header className="text-center">
    <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-500">
      Habit Forge
    </h1>
    <p className="mt-2 text-lg text-gray-600">Build consistency, one day at a time.</p>
  </header>
);