import { renderHook, act } from '@testing-library/react';
import { useTodos } from '../useTodos';
import { createDefaultSchema } from '../../utils/migration';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('useTodos', () => {
  beforeEach(() => {
    localStorageMock.clear();
    // Initialize with default schema
    localStorageMock.setItem(
      'todo-list-app-data',
      JSON.stringify(createDefaultSchema())
    );
  });

  it('should initialize with empty todos', () => {
    const { result } = renderHook(() => useTodos());
    expect(result.current.todos).toEqual([]);
  });

  it('should add a todo', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Test Todo');
    });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].title).toBe('Test Todo');
    expect(result.current.todos[0].completed).toBe(false);
  });

  it('should not add empty todos', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('');
      result.current.addTodo('   ');
    });

    expect(result.current.todos).toHaveLength(0);
  });

  it('should add todo with details and due date', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Test', 'Details', '2024-12-31');
    });

    expect(result.current.todos[0].details).toBe('Details');
    expect(result.current.todos[0].dueDate).toBe('2024-12-31');
  });

  it('should toggle todo completion', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Test Todo');
    });

    const todoId = result.current.todos[0].id;

    act(() => {
      result.current.toggleTodo(todoId);
    });

    expect(result.current.todos[0].completed).toBe(true);

    act(() => {
      result.current.toggleTodo(todoId);
    });

    expect(result.current.todos[0].completed).toBe(false);
  });

  it('should update todo', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Original Title');
    });

    const todoId = result.current.todos[0].id;

    act(() => {
      result.current.updateTodo(todoId, { title: 'Updated Title' });
    });

    expect(result.current.todos[0].title).toBe('Updated Title');
  });

  it('should delete todo', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Todo 1');
      result.current.addTodo('Todo 2');
    });

    const todoId = result.current.todos[0].id;

    act(() => {
      result.current.deleteTodo(todoId);
    });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].title).toBe('Todo 2');
  });

  it('should bulk delete todos', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Todo 1');
      result.current.addTodo('Todo 2');
      result.current.addTodo('Todo 3');
    });

    const ids = result.current.todos.slice(0, 2).map((t) => t.id);

    act(() => {
      result.current.bulkDeleteTodos(ids);
    });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].title).toBe('Todo 3');
  });

  it('should reorder todos', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Todo 1');
      result.current.addTodo('Todo 2');
      result.current.addTodo('Todo 3');
    });

    const todo1Id = result.current.todos[0].id;
    const todo3Id = result.current.todos[2].id;

    act(() => {
      result.current.reorderTodos(todo1Id, todo3Id);
    });

    expect(result.current.todos[0].title).toBe('Todo 2');
    expect(result.current.todos[2].title).toBe('Todo 1');
  });

  it('should filter and sort todos', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Todo 1');
      result.current.addTodo('Todo 2');
      result.current.toggleTodo(result.current.todos[0].id);
    });

    const filtered = result.current.getFilteredAndSortedTodos(
      'active',
      'created',
      ''
    );

    expect(filtered).toHaveLength(1);
    expect(filtered[0].title).toBe('Todo 2');
  });

  it('should search todos', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Buy groceries', 'Milk and eggs');
      result.current.addTodo('Call dentist');
    });

    const filtered = result.current.getFilteredAndSortedTodos(
      'all',
      'created',
      'groceries'
    );

    expect(filtered).toHaveLength(1);
    expect(filtered[0].title).toBe('Buy groceries');
  });

  it('should calculate stats correctly', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Todo 1', undefined, '2020-01-01'); // Overdue
      result.current.addTodo('Todo 2');
      result.current.toggleTodo(result.current.todos[0].id);
    });

    const stats = result.current.getStats;
    expect(stats.total).toBe(2);
    expect(stats.completed).toBe(1);
    expect(stats.overdue).toBe(0); // Completed tasks are not overdue
  });
});

