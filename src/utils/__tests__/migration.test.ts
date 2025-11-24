import {
  migrateSchema,
  validateSchema,
  createDefaultSchema,
} from '../migration';
import { TodoStorageSchema } from '../../types/todo';

describe('migration', () => {
  describe('createDefaultSchema', () => {
    it('should create a default schema', () => {
      const schema = createDefaultSchema();
      expect(schema.version).toBe(1);
      expect(schema.todos).toEqual([]);
    });
  });

  describe('validateSchema', () => {
    it('should validate a correct schema', () => {
      const schema: TodoStorageSchema = {
        version: 1,
        todos: [
          {
            id: '1',
            title: 'Test',
            completed: false,
            createdAt: new Date().toISOString(),
            order: 0,
          },
        ],
      };
      expect(validateSchema(schema)).toBe(true);
    });

    it('should reject invalid schema', () => {
      expect(validateSchema(null)).toBe(false);
      expect(validateSchema({})).toBe(false);
      expect(validateSchema({ version: 1 })).toBe(false);
      expect(validateSchema({ version: 1, todos: 'not an array' })).toBe(false);
    });

    it('should reject schema with invalid todos', () => {
      const invalidSchema = {
        version: 1,
        todos: [
          {
            id: '1',
            // missing required fields
          },
        ],
      };
      expect(validateSchema(invalidSchema)).toBe(false);
    });
  });

  describe('migrateSchema', () => {
    it('should return current version schema as-is', () => {
      const schema: TodoStorageSchema = {
        version: 1,
        todos: [],
      };
      const migrated = migrateSchema(schema);
      expect(migrated).toEqual(schema);
    });

    it('should migrate unversioned array data', () => {
      const oldData = [
        {
          id: '1',
          title: 'Test',
          completed: false,
          createdAt: new Date().toISOString(),
          order: 0,
        },
      ];
      const migrated = migrateSchema(oldData);
      expect(migrated.version).toBe(1);
      expect(migrated.todos).toEqual(oldData);
    });

    it('should migrate unversioned object with todos', () => {
      const oldData = {
        todos: [
          {
            id: '1',
            title: 'Test',
            completed: false,
            createdAt: new Date().toISOString(),
            order: 0,
          },
        ],
      };
      const migrated = migrateSchema(oldData);
      expect(migrated.version).toBe(1);
      expect(migrated.todos).toEqual(oldData.todos);
    });

    it('should handle empty unversioned data', () => {
      const migrated = migrateSchema({});
      expect(migrated.version).toBe(1);
      expect(migrated.todos).toEqual([]);
    });
  });
});



