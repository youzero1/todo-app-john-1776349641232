'use client';

import { useState } from 'react';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAdd(inputValue);
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="flex items-center gap-3 bg-white rounded-2xl shadow-sm border border-purple-100 px-4 py-3 focus-within:border-violet-400 focus-within:shadow-md transition-all duration-200">
        <div className="w-5 h-5 rounded-full border-2 border-purple-200 flex-shrink-0" />
        <input
          type="text"
          value={inputValue}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 outline-none text-gray-700 placeholder-gray-300 bg-transparent text-sm font-medium"
        />
        <button
          type="submit"
          disabled={!inputValue.trim()}
          className="bg-gradient-to-r from-violet-500 to-indigo-500 text-white text-sm font-semibold px-4 py-2 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed hover:from-violet-600 hover:to-indigo-600 transition-all duration-200 flex-shrink-0"
        >
          Add
        </button>
      </div>
    </form>
  );
}
