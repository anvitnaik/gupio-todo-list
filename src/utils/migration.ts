import { TodoStorageSchema, Todo } from '../types/todo';

/**
 * Current schema version
 * Increment this when the schema changes
 */
const CURRENT_VERSION = 1;

/**
 * Migration utilities for localStorage schema versioning
 * 
 * Design decision: Versioned schema allows graceful upgrades.
 * When schema changes, add a new migration function to transform
 * old data to new format.
 */

/**
 * Migrates old schema versions to current version
 */
export function migrateSchema(data: any): TodoStorageSchema {
  // Version 1 is the initial version, no migration needed
  if (data.version === CURRENT_VERSION) {
    return data;
  }

  // Handle unversioned data (legacy)
  if (!data.version) {
    return {
      version: CURRENT_VERSION,
      todos: Array.isArray(data) ? data : data.todos || [],
    };
  }

  // Future migrations would go here
  // Example:
  // if (data.version === 1) {
  //   return migrateFromV1ToV2(data);
  // }

  return {
    version: CURRENT_VERSION,
    todos: data.todos || [],
  };
}

/**
 * Validates the schema structure
 */
export function validateSchema(data: any): data is TodoStorageSchema {
  if (!data || typeof data !== 'object') return false;
  if (typeof data.version !== 'number') return false;
  if (!Array.isArray(data.todos)) return false;
  
  // Validate each todo item
  return data.todos.every((todo: any) => {
    return (
      typeof todo.id === 'string' &&
      typeof todo.title === 'string' &&
      typeof todo.completed === 'boolean' &&
      typeof todo.createdAt === 'string' &&
      typeof todo.order === 'number'
    );
  });
}

/**
 * Creates a default schema
 */
export function createDefaultSchema(): TodoStorageSchema {
  return {
    version: CURRENT_VERSION,
    todos: [],
  };
}



