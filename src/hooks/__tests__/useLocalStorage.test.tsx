import { renderHook, act } from '@testing-library/react';
import { useLocalStorage, resetLocalStorage } from '../useLocalStorage';
import { TodoStorageSchema } from '../../types/todo';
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

// Mock window.location.reload
const originalReload = window.location.reload;
beforeAll(() => {
  Object.defineProperty(window, 'location', {
    value: { reload: jest.fn() },
    writable: true,
  });
});

afterAll(() => {
  window.location.reload = originalReload;
});

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorageMock.clear();
  });

  it('should initialize with default value when localStorage is empty', () => {
    const defaultValue = createDefaultSchema();
    const { result } = renderHook(() => useLocalStorage(defaultValue));

    expect(result.current[0]).toEqual(defaultValue);
  });

  it('should load value from localStorage', () => {
    const storedValue: TodoStorageSchema = {
      version: 1,
      todos: [
        {
          id: '1',
          title: 'Stored Todo',
          completed: false,
          createdAt: new Date().toISOString(),
          order: 0,
        },
      ],
    };

    localStorageMock.setItem(
      'todo-list-app-data',
      JSON.stringify(storedValue)
    );

    const { result } = renderHook(() =>
      useLocalStorage(createDefaultSchema())
    );

    expect(result.current[0]).toEqual(storedValue);
  });

  it('should save value to localStorage', () => {
    const { result } = renderHook(() =>
      useLocalStorage(createDefaultSchema())
    );

    const newValue: TodoStorageSchema = {
      version: 1,
      todos: [
        {
          id: '1',
          title: 'New Todo',
          completed: false,
          createdAt: new Date().toISOString(),
          order: 0,
        },
      ],
    };

    act(() => {
      result.current[1](newValue);
    });

    const stored = JSON.parse(
      localStorageMock.getItem('todo-list-app-data') || '{}'
    );
    expect(stored).toEqual(newValue);
  });

  it('should handle corrupt JSON gracefully', () => {
    localStorageMock.setItem('todo-list-app-data', 'invalid json{');

    const defaultValue = createDefaultSchema();
    const { result } = renderHook(() => useLocalStorage(defaultValue));

    // Should fall back to default value
    expect(result.current[0]).toEqual(defaultValue);
  });

  it('should migrate unversioned data', () => {
    const oldData = [
      {
        id: '1',
        title: 'Old Todo',
        completed: false,
        createdAt: new Date().toISOString(),
        order: 0,
      },
    ];

    localStorageMock.setItem('todo-list-app-data', JSON.stringify(oldData));

    const { result } = renderHook(() =>
      useLocalStorage(createDefaultSchema())
    );

    expect(result.current[0].version).toBe(1);
    expect(result.current[0].todos).toEqual(oldData);
  });

  it('should handle storage events from other tabs', () => {
    const { result } = renderHook(() =>
      useLocalStorage(createDefaultSchema())
    );

    const newValue: TodoStorageSchema = {
      version: 1,
      todos: [
        {
          id: '1',
          title: 'Synced Todo',
          completed: false,
          createdAt: new Date().toISOString(),
          order: 0,
        },
      ],
    };

    act(() => {
      const event = new StorageEvent('storage', {
        key: 'todo-list-app-data',
        newValue: JSON.stringify(newValue),
      });
      window.dispatchEvent(event);
    });

    expect(result.current[0]).toEqual(newValue);
  });

  it('should clear error', () => {
    const { result } = renderHook(() =>
      useLocalStorage(createDefaultSchema())
    );

    act(() => {
      result.current[3](); // clearError
    });

    expect(result.current[2]).toBeNull();
  });
});



