import React, { useState } from 'react';
import { Todo } from '../types/todo';
import { TodoItem } from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Todo>) => void;
  onDelete: (id: string) => void;
  onReorder: (draggedId: string, targetId: string) => void;
}

/**
 * TodoList component with drag-and-drop
 * 
 * Design decision: Using HTML5 drag-and-drop API (no external library)
 * for simplicity and zero dependencies. This keeps the bundle size small.
 * 
 * Accessibility: Keyboard navigation support for reordering would require
 * additional implementation. For now, drag-and-drop is mouse/touch only.
 */
export function TodoList({
  todos,
  onToggle,
  onUpdate,
  onDelete,
  onReorder,
}: TodoListProps) {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  const handleDragStart = (todoId: string) => (e: React.DragEvent) => {
    setDraggedId(todoId);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', '');
    // Add visual feedback
    if (e.currentTarget instanceof HTMLElement) {
      e.currentTarget.style.opacity = '0.5';
    }
  };

  const handleDragEnd = (e: React.DragEvent) => {
    setDraggedId(null);
    setDragOverId(null);
    if (e.currentTarget instanceof HTMLElement) {
      e.currentTarget.style.opacity = '1';
    }
  };

  const handleDragOver = (todoId: string) => (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverId(todoId);
  };

  const handleDragLeave = () => {
    setDragOverId(null);
  };

  const handleDrop = (targetId: string) => (e: React.DragEvent) => {
    e.preventDefault();
    setDragOverId(null);

    if (draggedId && draggedId !== targetId) {
      onReorder(draggedId, targetId);
    }

    setDraggedId(null);
  };

  if (todos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-lg">No tasks found. Add one above to get started!</p>
      </div>
    );
  }

  return (
    <div
      role="list"
      aria-label="Todo list"
      className="space-y-2"
    >
      {todos.map((todo) => (
        <div
          key={todo.id}
          draggable
          onDragStart={handleDragStart(todo.id)}
          onDragEnd={handleDragEnd}
          onDragOver={handleDragOver(todo.id)}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop(todo.id)}
          className={`transition-all ${
            dragOverId === todo.id && draggedId !== todo.id
              ? 'transform translate-y-2'
              : ''
          }`}
        >
          <TodoItem
            todo={todo}
            onToggle={onToggle}
            onUpdate={onUpdate}
            onDelete={onDelete}
            isDragging={draggedId === todo.id}
            dragHandleProps={{
              onMouseDown: (e: React.MouseEvent) => {
                // Prevent text selection while dragging
                e.preventDefault();
              },
            }}
          />
        </div>
      ))}
    </div>
  );
}

