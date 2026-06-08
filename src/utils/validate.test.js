const { validatePlaylistItem, validateString } = require('./validate');

describe('Validation Utility', () => {
  describe('validateString', () => {
    it('should accept valid strings', () => {
      expect(() => validateString('test', 'fieldName')).not.toThrow();
      expect(() => validateString('a', 'fieldName')).not.toThrow();
    });

    it('should reject missing required fields', () => {
      expect(() => validateString(undefined, 'fieldName')).toThrow('fieldName is required');
      expect(() => validateString(null, 'fieldName')).toThrow('fieldName is required');
      expect(() => validateString('', 'fieldName')).toThrow('fieldName is required');
    });

    it('should reject oversized strings', () => {
      const longString = 'a'.repeat(256);
      expect(() => validateString(longString, 'fieldName')).toThrow('fieldName must not exceed 255 characters');
    });

    it('should reject invalid types', () => {
      expect(() => validateString(123, 'fieldName')).toThrow('fieldName must be a string');
      expect(() => validateString({}, 'fieldName')).toThrow('fieldName must be a string');
      expect(() => validateString([], 'fieldName')).toThrow('fieldName must be a string');
    });
  });

  describe('validatePlaylistItem', () => {
    it('should accept valid playlist items', () => {
      const validItem = {
        title: 'Song Title',
        artist: 'Artist Name',
        duration: 180
      };
      expect(() => validatePlaylistItem(validItem)).not.toThrow();
    });

    it('should reject missing required fields', () => {
      expect(() => validatePlaylistItem({ artist: 'Artist', duration: 180 })).toThrow('title is required');
      expect(() => validatePlaylistItem({ title: 'Song', duration: 180 })).toThrow('artist is required');
      expect(() => validatePlaylistItem({ title: 'Song', artist: 'Artist' })).toThrow('duration is required');
    });

    it('should reject oversized strings', () => {
      const longString = 'a'.repeat(256);
      const item = {
        title: longString,
        artist: 'Artist',
        duration: 180
      };
      expect(() => validatePlaylistItem(item)).toThrow('title must not exceed 255 characters');
    });

    it('should reject invalid types', () => {
      const item = {
        title: 123,
        artist: 'Artist',
        duration: 180
      };
      expect(() => validatePlaylistItem(item)).toThrow('title must be a string');
    });
  });
});
