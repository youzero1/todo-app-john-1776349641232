'use client';

import { useState } from 'react';
import TodoInput from './TodoInput';
import TodoList from './TodoList';
import TodoFilter from './TodoFilter';

export type FilterType = 'all' | 'active' | 'completed';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  const addTodo = (text: string) => {
    if (text.trim() === '') return;
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: text.trim(),
      completed: false,
      createdAt: new Date()
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const editTodo = (id: string, newText: string) => {
    if (newText.trim() === '') return;
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: newText.trim() } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeTodosCount = todos.filter((t) => !t.completed).length;
  const completedTodosCount = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen flex flex-col items-center py-16 px-4">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600 mb-2">
            My Todos
          </h1>
          <p className="text-purple-400 text-sm font-medium">
            Stay organized, stay productive
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-purple-100 text-center">
            <div className="text-2xl font-bold text-violet-600">{todos.length}</div>
            <div className="text-xs text-gray-500 font-medium mt-1">Total</div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-purple-100 text-center">
            <div className="text-2xl font-bold text-indigo-500">{activeTodosCount}</div>
            <div className="text-xs text-gray-500 font-medium mt-1">Active</div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-purple-100 text-center">
            <div className="text-2xl font-bold text-green-500">{completedTodosCount}</div>
            <div className="text-xs text-gray-500 font-medium mt-1">Done</div>
          </div>
        </div>

        {/* Input */}
        <TodoInput onAdd={addTodo} />

        {/* Filter */}
        {todos.length > 0 && (
          <TodoFilter
            filter={filter}
            onFilterChange={setFilter}
            onClearCompleted={clearCompleted}
            completedCount={completedTodosCount}
          />
        )}

        {/* List */}
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        {/* Empty State */}
        {filteredTodos.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">
              {filter === 'completed' ? '🎉' : filter === 'active' ? '✨' : '📝'}
            </div>
            <p className="text-gray-400 font-medium">
              {filter === 'completed'
                ? 'No completed tasks yet'
                : filter === 'active'
                ? 'No active tasks'
                : 'Add your first task above!'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
