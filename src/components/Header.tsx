import React from 'react';

/**
 * Header component
 * 
 * Accessibility: Using semantic HTML with proper heading hierarchy
 */
export function Header() {
  return (
    <header className="py-6 px-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold text-center">
          📝 To-Do List
        </h1>
        <p className="text-center mt-2">
          Stay organized and get things done
        </p>
      </div>
    </header>
  );
}

