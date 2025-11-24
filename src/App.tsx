import React, { useState, useMemo } from 'react';
import { FilterType, SortType } from './types/todo';
import { useTodos } from './hooks/useTodos';
import { Header } from './components/Header';
import { AddTodoForm } from './components/AddTodoForm';
import { Filters } from './components/Filters';
import { TodoList } from './components/TodoList';
import { Footer } from './components/Footer';


function App() {
  const {
    todos,
    addTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
    bulkDeleteTodos,
    reorderTodos,
    getFilteredAndSortedTodos,
    getStats,
    error,
    clearError,
  } = useTodos();

  const [filter, setFilter] = useState<FilterType>('all');
  const [sort, setSort] = useState<SortType>('created');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTodos = useMemo(
    () => getFilteredAndSortedTodos(filter, sort, searchQuery),
    [getFilteredAndSortedTodos, filter, sort, searchQuery]
  );

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto max-w-4xl px-4 py-8 relative z-10">
        <AddTodoForm onAdd={addTodo} />
        <Filters
          filter={filter}
          sort={sort}
          searchQuery={searchQuery}
          onFilterChange={setFilter}
          onSortChange={setSort}
          onSearchChange={setSearchQuery}
        />
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onUpdate={updateTodo}
          onDelete={deleteTodo}
          onReorder={reorderTodos}
        />
        <Footer
          total={getStats.total}
          completed={getStats.completed}
          overdue={getStats.overdue}
          error={error}
          onClearError={clearError}
        />
      </main>
    </div>
  );
}

export default App;

