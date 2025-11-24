import React from 'react';
import { resetLocalStorage } from '../hooks/useLocalStorage';

interface FooterProps {
  total: number;
  completed: number;
  overdue: number;
  error?: Error | null;
  onClearError?: () => void;
}

/**
 * Footer component with stats and error handling
 * 
 * Accessibility: Clear information display, error announcements
 */
export function Footer({
  total,
  completed,
  overdue,
  error,
  onClearError,
}: FooterProps) {
  const handleReset = () => {
    if (
      window.confirm(
        'This will reset all your todos and reload the page. Are you sure?'
      )
    ) {
      resetLocalStorage();
    }
  };

  return (
    <footer className="glass-card rounded-lg shadow-md p-4 mt-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm">
          <span className="font-semibold">Total:</span> {total} |{' '}
          <span className="font-semibold">Completed:</span> {completed} |{' '}
          <span className="font-semibold text-red-300">Overdue:</span> {overdue}
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleReset}
            className="px-4 py-2 rounded-lg text-sm glass-card hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-orange-400 transition-colors"
            aria-label="Reset all data"
          >
            Reset Data
          </button>
        </div>
      </div>

      {error && (
        <div
          className="mt-4 p-3 glass-card rounded-lg border border-red-400/50"
          role="alert"
          aria-live="assertive"
        >
          <p className="text-sm font-semibold mb-1 text-red-300">
            Error: {error.message}
          </p>
          <p className="text-xs mb-2 opacity-90">
            There was an issue saving your data. You can try resetting the data
            or refreshing the page.
          </p>
          {onClearError && (
            <button
              onClick={onClearError}
              className="text-xs underline hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-red-400 rounded px-1"
            >
              Dismiss
            </button>
          )}
        </div>
      )}
    </footer>
  );
}
