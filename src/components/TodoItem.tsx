import React, { useState, useRef, useEffect } from 'react';
import { Todo } from '../types/todo';
import { formatDate, formatDateForInput, isOverdue } from '../utils/dateFormatter';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Todo>) => void;
  onDelete: (id: string) => void;
  isDragging?: boolean;
  dragHandleProps?: any;
}

/**
 * TodoItem component with inline editing
 * 
 * Accessibility: Keyboard navigation, ARIA labels, focus management
 * Design decision: Inline editing provides better UX than separate edit mode
 */
export function TodoItem({
  todo,
  onToggle,
  onUpdate,
  onDelete,
  isDragging = false,
  dragHandleProps,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDetails, setEditDetails] = useState(todo.details || '');
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || '');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const titleInputRef = useRef<HTMLInputElement>(null);

  const overdue = isOverdue(todo.dueDate, todo.completed);

  useEffect(() => {
    if (isEditing && titleInputRef.current) {
      titleInputRef.current.focus();
      titleInputRef.current.select();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(todo.id, {
        title: editTitle.trim(),
        details: editDetails.trim() || undefined,
        dueDate: editDueDate || undefined,
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDetails(todo.details || '');
    setEditDueDate(todo.dueDate || '');
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const handleDelete = () => {
    onDelete(todo.id);
    setShowDeleteConfirm(false);
  };

  return (
    <div
      className={`glass-card rounded-lg shadow-sm p-4 mb-3 transition-all ${
        isDragging ? 'opacity-50' : ''
      } ${todo.completed ? 'opacity-75' : ''}`}
      role="listitem"
      aria-label={`Todo: ${todo.title}`}
    >
      {isEditing ? (
        <div className="space-y-3">
          <input
            ref={titleInputRef}
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            className="glass-input w-full px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
            aria-label="Edit todo title"
          />
          <textarea
            value={editDetails}
            onChange={(e) => setEditDetails(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={3}
            className="glass-input w-full px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
            placeholder="Details (optional)"
            aria-label="Edit todo details"
          />
          <input
            type="date"
            value={editDueDate ? formatDateForInput(editDueDate) : ''}
            onChange={(e) => setEditDueDate(e.target.value || '')}
            className="glass-input w-full px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
            aria-label="Edit due date"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="btn-primary px-4 py-1 rounded"
              aria-label="Save changes"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-1 rounded glass-card"
              aria-label="Cancel editing"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            className="mt-1 w-5 h-5 cursor-pointer"
            aria-label={`Mark ${todo.title} as ${todo.completed ? 'incomplete' : 'complete'}`}
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-2">
              <h3
                className={`flex-1 text-lg ${
                  todo.completed ? 'line-through opacity-60' : ''
                }`}
              >
                {todo.title}
              </h3>
              <div className="flex gap-1 flex-shrink-0">
                <button
                  {...dragHandleProps}
                  className="p-1 rounded hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  aria-label="Drag to reorder"
                  title="Drag to reorder"
                >
                  ⋮⋮
                </button>
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-1 rounded hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  aria-label={`Edit ${todo.title}`}
                  title="Edit"
                >
                  ✏️
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="p-1 rounded hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  aria-label={`Delete ${todo.title}`}
                  title="Delete"
                >
                  🗑️
                </button>
              </div>
            </div>
            {todo.details && (
              <p className="mt-1 text-sm whitespace-pre-wrap opacity-90">
                {todo.details}
              </p>
            )}
            {todo.dueDate && (
              <p
                className={`mt-2 text-sm ${
                  overdue ? 'font-semibold text-red-300' : 'opacity-80'
                }`}
              >
                📅 Due: {formatDate(todo.dueDate)}
                {overdue && ' (Overdue)'}
              </p>
            )}
          </div>
        </div>
      )}

      {showDeleteConfirm && (
        <div className="mt-3 p-3 glass-card rounded border border-red-400/50">
          <p className="text-sm mb-2">
            Are you sure you want to delete this task?
          </p>
          <div className="flex gap-2">
            <button
              onClick={handleDelete}
              className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400"
            >
              Delete
            </button>
            <button
              onClick={() => setShowDeleteConfirm(false)}
              className="px-3 py-1 glass-card rounded text-sm hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-orange-400"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
