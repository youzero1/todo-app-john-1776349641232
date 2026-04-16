'use client';

import { FilterType } from './TodoApp';

interface TodoFilterProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onClearCompleted: () => void;
  completedCount: number;
}

export default function TodoFilter({
  filter,
  onFilterChange,
  onClearCompleted,
  completedCount
}: TodoFilterProps) {
  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' }
  ];

  return (
    <div className="flex items-center justify-between mb-4 px-1">
      <div className="flex items-center gap-1 bg-white rounded-xl shadow-sm border border-purple-100 p-1">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
              filter === f.value
                ? 'bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-sm'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-xs font-medium text-red-400 hover:text-red-600 transition-colors duration-200"
        >
          Clear done ({completedCount})
        </button>
      )}
    </div>
  );
}
