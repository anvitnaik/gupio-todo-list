import React, { useState, FormEvent } from 'react';

interface AddTodoFormProps {
  onAdd: (title: string, details?: string, dueDate?: string) => void;
}

/**
 * AddTodoForm component
 * 
 * Accessibility: Proper form labels, ARIA attributes, keyboard navigation
 * Design decision: Using controlled inputs for better form handling
 */
export function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title, details || undefined, dueDate || undefined);
      setTitle('');
      setDetails('');
      setDueDate('');
      setShowAdvanced(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-card rounded-lg shadow-md p-4 mb-6"
      aria-label="Add new todo"
    >
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="glass-input flex-1 px-4 py-2 rounded-lg"
          aria-label="Todo title"
          aria-required="true"
          required
          autoFocus
        />
        <button
          type="submit"
          className="btn-primary px-6 py-2 rounded-lg font-medium"
          aria-label="Add todo"
        >
          Add
        </button>
      </div>

      <button
        type="button"
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="text-sm rounded px-2 py-1"
        aria-expanded={showAdvanced}
        aria-controls="advanced-options"
      >
        {showAdvanced ? '▼' : '▶'} {showAdvanced ? 'Hide' : 'Show'} optional fields
      </button>

      {showAdvanced && (
        <div id="advanced-options" className="mt-3 space-y-2">
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Additional details (optional)"
            rows={3}
            className="glass-input w-full px-4 py-2 rounded-lg resize-none"
            aria-label="Todo details"
          />
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="glass-input w-full px-4 py-2 rounded-lg"
            aria-label="Due date"
          />
        </div>
      )}
    </form>
  );
}
