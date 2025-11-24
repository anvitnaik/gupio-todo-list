import { useMemo } from 'react';
import { Todo, FilterType, SortType } from '../types/todo';
import { TodoStorageSchema } from '../types/todo';
import { useLocalStorage } from './useLocalStorage';
import { generateId } from '../utils/idGenerator';
import { getCurrentDateISO, isOverdue } from '../utils/dateFormatter';
import { createDefaultSchema } from '../utils/migration';

/**
 * Custom hook for todo management
 * 
 * Design decision: Centralizing all todo operations in a single hook
 * makes the code more maintainable and testable. Components just call
 * simple functions rather than managing complex state logic.
 */
export function useTodos() {
  const [storage, setStorage, error, clearError] = useLocalStorage<TodoStorageSchema>(
    createDefaultSchema()
  );

  const todos = storage.todos;

  /**
   * Add a new todo
   */
  const addTodo = (title: string, details?: string, dueDate?: string) => {
    if (!title.trim()) return;

    const newTodo: Todo = {
      id: generateId(),
      title: title.trim(),
      details: details?.trim(),
      dueDate,
      completed: false,
      createdAt: getCurrentDateISO(),
      order: todos.length,
    };

    setStorage((prev) => ({
      ...prev,
      todos: [...prev.todos, newTodo],
    }));
  };

  /**
   * Update a todo
   */
  const updateTodo = (id: string, updates: Partial<Omit<Todo, 'id' | 'createdAt'>>) => {
    setStorage((prev) => ({
      ...prev,
      todos: prev.todos.map((todo) =>
        todo.id === id ? { ...todo, ...updates } : todo
      ),
    }));
  };

  /**
   * Toggle todo completion
   */
  const toggleTodo = (id: string) => {
    setStorage((prev) => ({
      ...prev,
      todos: prev.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ),
    }));
  };

  /**
   * Delete a todo
   */
  const deleteTodo = (id: string) => {
    setStorage((prev) => ({
      ...prev,
      todos: prev.todos.filter((todo) => todo.id !== id),
    }));
  };

  /**
   * Bulk delete todos
   */
  const bulkDeleteTodos = (ids: string[]) => {
    setStorage((prev) => ({
      ...prev,
      todos: prev.todos.filter((todo) => !ids.includes(todo.id)),
    }));
  };

  /**
   * Reorder todos (for drag-and-drop)
   * Uses IDs to work correctly with filtered lists
   */
  const reorderTodos = (draggedId: string, targetId: string) => {
    setStorage((prev) => {
      const todosArray = [...prev.todos];
      const draggedIndex = todosArray.findIndex((t) => t.id === draggedId);
      const targetIndex = todosArray.findIndex((t) => t.id === targetId);

      if (draggedIndex === -1 || targetIndex === -1 || draggedIndex === targetIndex) {
        return prev;
      }

      const [removed] = todosArray.splice(draggedIndex, 1);
      todosArray.splice(targetIndex, 0, removed);

      // Update order values
      const reordered = todosArray.map((todo, index) => ({
        ...todo,
        order: index,
      }));

      return {
        ...prev,
        todos: reordered,
      };
    });
  };

  /**
   * Filter and sort todos
   */
  const getFilteredAndSortedTodos = (
    filter: FilterType,
    sort: SortType,
    searchQuery: string
  ): Todo[] => {
    let filtered = [...todos];

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (todo) =>
          todo.title.toLowerCase().includes(query) ||
          todo.details?.toLowerCase().includes(query)
      );
    }

    // Apply status filter
    if (filter === 'active') {
      filtered = filtered.filter((todo) => !todo.completed);
    } else if (filter === 'completed') {
      filtered = filtered.filter((todo) => todo.completed);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      if (sort === 'dueDate') {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      } else {
        // Sort by creation date
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
    });

    return filtered;
  };

  /**
   * Get task statistics
   */
  const getStats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((todo) => todo.completed).length;
    const overdue = todos.filter((todo) => isOverdue(todo.dueDate, todo.completed)).length;

    return { total, completed, overdue };
  }, [todos]);

  return {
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
  };
}

