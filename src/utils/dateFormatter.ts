/**
 * Date formatting utilities
 * 
 * Design decision: Centralized date formatting ensures consistency
 * across the app and makes it easy to change date display format
 */

/**
 * Formats a date string to a readable format
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Formats a date string to a format suitable for input[type="date"]
 */
export function formatDateForInput(dateString: string): string {
  const date = new Date(dateString);
  return date.toISOString().split('T')[0];
}

/**
 * Checks if a date is overdue (past and not completed)
 */
export function isOverdue(dateString: string | undefined, completed: boolean): boolean {
  if (!dateString || completed) return false;
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  date.setHours(0, 0, 0, 0);
  return date < today;
}

/**
 * Gets the current date in ISO format
 */
export function getCurrentDateISO(): string {
  return new Date().toISOString();
}



