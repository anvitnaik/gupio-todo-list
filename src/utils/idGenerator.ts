/**
 * Generates a unique ID for todos
 * Using timestamp + random for uniqueness
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}



