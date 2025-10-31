
import React from 'react';
import { RefreshIcon } from './icons';

interface MotivationalQuoteProps {
  quote: string;
  isLoading: boolean;
  onNewQuote: () => void;
}

export const MotivationalQuote: React.FC<MotivationalQuoteProps> = ({ quote, isLoading, onNewQuote }) => {
  return (
    <div className="relative bg-gradient-to-br from-white to-gray-100 rounded-xl p-6 shadow-2xl text-center ring-1 ring-black/5">
      <p className="text-lg italic text-cyan-600 mb-4">Daily Inspiration</p>
      {isLoading ? (
        <div className="h-12 bg-gray-200/50 rounded-md animate-pulse"></div>
      ) : (
        <blockquote className="text-xl font-medium text-gray-700">
          "{quote}"
        </blockquote>
      )}
      <button 
        onClick={onNewQuote}
        disabled={isLoading}
        className="absolute top-4 right-4 text-gray-500 hover:text-cyan-500 transition-colors duration-200 disabled:opacity-50"
        aria-label="Get a new quote"
      >
        <RefreshIcon spinning={isLoading} />
      </button>
    </div>
  );
};