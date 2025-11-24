import React from 'react';
import { FilterType, SortType } from '../types/todo';

interface FiltersProps {
  filter: FilterType;
  sort: SortType;
  searchQuery: string;
  onFilterChange: (filter: FilterType) => void;
  onSortChange: (sort: SortType) => void;
  onSearchChange: (query: string) => void;
}

/**
 * Filters component
 * 
 * Accessibility: Proper labels, keyboard navigation, ARIA attributes
 */
export function Filters({
  filter,
  sort,
  searchQuery,
  onFilterChange,
  onSortChange,
  onSearchChange,
}: FiltersProps) {
  return (
    <div className="glass-card rounded-lg shadow-md p-4 mb-6 space-y-4">
      {/* Search */}
      <div>
        <label htmlFor="search" className="block text-sm font-medium mb-1">
          Search
        </label>
        <input
          id="search"
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by title or description..."
          className="glass-input w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
          aria-label="Search todos"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Filter */}
        <div>
          <label htmlFor="filter" className="block text-sm font-medium mb-1">
            Filter
          </label>
          <select
            id="filter"
            value={filter}
            onChange={(e) => onFilterChange(e.target.value as FilterType)}
            className="glass-input w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            aria-label="Filter todos"
          >
            <option value="all">All Tasks</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Sort */}
        <div>
          <label htmlFor="sort" className="block text-sm font-medium mb-1">
            Sort By
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortType)}
            className="glass-input w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            aria-label="Sort todos"
          >
            <option value="created">Creation Date</option>
            <option value="dueDate">Due Date</option>
          </select>
        </div>
      </div>
    </div>
  );
}
