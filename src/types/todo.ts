/**
 * Todo item type definition
 * 
 * Design decision: Using a versioned schema allows for future migrations
 * when localStorage structure needs to change. The version field helps
 * detect and migrate old data formats.
 */
export interface Todo {
  id: string;
  title: string;
  details?: string;
  dueDate?: string; // ISO date string
  completed: boolean;
  createdAt: string; // ISO date string
  order: number; // For drag-and-drop ordering
}

/**
 * Storage schema with versioning for migration support
 */
export interface TodoStorageSchema {
  version: number;
  todos: Todo[];
}

/**
 * Filter types for task filtering
 */
export type FilterType = 'all' | 'active' | 'completed';

/**
 * Sort types for task sorting
 */
export type SortType = 'created' | 'dueDate';



