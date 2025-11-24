import {
  formatDate,
  formatDateForInput,
  isOverdue,
  getCurrentDateISO,
} from '../dateFormatter';

describe('dateFormatter', () => {
  describe('formatDate', () => {
    it('should format a date string correctly', () => {
      const dateString = '2024-01-15T10:00:00.000Z';
      const formatted = formatDate(dateString);
      expect(formatted).toBeTruthy();
      expect(typeof formatted).toBe('string');
    });
  });

  describe('formatDateForInput', () => {
    it('should format date for input[type="date"]', () => {
      const dateString = '2024-01-15T10:00:00.000Z';
      const formatted = formatDateForInput(dateString);
      expect(formatted).toBe('2024-01-15');
    });
  });

  describe('isOverdue', () => {
    it('should return false for completed tasks', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      expect(isOverdue(yesterday.toISOString(), true)).toBe(false);
    });

    it('should return false for tasks without due date', () => {
      expect(isOverdue(undefined, false)).toBe(false);
    });

    it('should return true for overdue incomplete tasks', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      expect(isOverdue(yesterday.toISOString(), false)).toBe(true);
    });

    it('should return false for future dates', () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      expect(isOverdue(tomorrow.toISOString(), false)).toBe(false);
    });
  });

  describe('getCurrentDateISO', () => {
    it('should return a valid ISO date string', () => {
      const date = getCurrentDateISO();
      expect(date).toBeTruthy();
      expect(new Date(date).toISOString()).toBe(date);
    });
  });
});



