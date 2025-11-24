import { useState, useEffect, useCallback } from 'react';
import { TodoStorageSchema } from '../types/todo';
import { migrateSchema, validateSchema, createDefaultSchema } from '../utils/migration';

/**
 * LocalStorage key name for todos
 * 
 * Design decision: Using a namespaced key prevents conflicts
 * with other apps using localStorage
 */
const STORAGE_KEY = 'todo-list-app-data';

/**
 * Custom hook for localStorage with versioning and error handling
 * 
 * Design decision: This hook encapsulates all localStorage logic,
 * including error handling for corrupt JSON, migration, and validation.
 * This makes it reusable and testable.
 * 
 * @param defaultValue - Default value if localStorage is empty or invalid
 * @returns [value, setValue, error, clearError] tuple
 */
export function useLocalStorage<T extends TodoStorageSchema>(
  defaultValue: T
): [T, (value: T | ((prev: T) => T)) => void, Error | null, () => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(STORAGE_KEY);
      if (!item) {
        return defaultValue;
      }

      const parsed = JSON.parse(item);
      
      // Migrate if needed
      const migrated = migrateSchema(parsed);
      
      // Validate schema
      if (!validateSchema(migrated)) {
        console.warn('Invalid schema detected, using default');
        return defaultValue;
      }

      return migrated as T;
    } catch (error) {
      // Handle corrupt JSON
      console.error('Error reading from localStorage:', error);
      return defaultValue;
    }
  });

  const [error, setError] = useState<Error | null>(null);

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    try {
      setError(null);
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(valueToStore));
    } catch (error) {
      const err = error instanceof Error ? error : new Error('Failed to save to localStorage');
      console.error('Error saving to localStorage:', err);
      setError(err);
    }
  }, [storedValue]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Listen for storage events (from other tabs)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          const migrated = migrateSchema(parsed);
          if (validateSchema(migrated)) {
            setStoredValue(migrated as T);
          }
        } catch (error) {
          console.error('Error syncing from storage event:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return [storedValue, setValue, error, clearError];
}

/**
 * Utility function to reset localStorage (for error recovery)
 */
export function resetLocalStorage(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  } catch (error) {
    console.error('Error resetting localStorage:', error);
  }
}



