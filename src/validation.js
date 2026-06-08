/**
 * Input validation utility module
 * Provides reusable validator functions for API endpoints
 */

/**
 * Validates that required fields are present and not empty
 * @param {Object} data - The data object to validate
 * @param {Array<string>} requiredFields - Array of field names that are required
 * @returns {Object} - { isValid: boolean, errors: Array<string> }
 */
function validateRequiredFields(data, requiredFields) {
  const errors = [];
  
  if (!data || typeof data !== 'object') {
    return {
      isValid: false,
      errors: ['Input data must be a valid object']
    };
  }
  
  for (const field of requiredFields) {
    if (!(field in data) || data[field] === null || data[field] === undefined || data[field] === '') {
      errors.push(`Field "${field}" is required`);
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Validates that a value matches the expected type
 * @param {*} value - The value to validate
 * @param {string} expectedType - The expected type (e.g., 'string', 'number', 'boolean', 'array', 'object')
 * @returns {Object} - { isValid: boolean, error: string|null }
 */
function validateType(value, expectedType) {
  let actualType;
  
  if (value === null) {
    actualType = 'null';
  } else if (Array.isArray(value)) {
    actualType = 'array';
  } else {
    actualType = typeof value;
  }
  
  const isValid = actualType === expectedType;
  
  return {
    isValid,
    error: isValid ? null : `Expected type "${expectedType}" but got "${actualType}"`
  };
}

/**
 * Validates that a string value meets length requirements
 * @param {string} value - The string value to validate
 * @param {Object} options - Validation options
 * @param {number} options.minLength - Minimum length (optional)
 * @param {number} options.maxLength - Maximum length (optional)
 * @returns {Object} - { isValid: boolean, error: string|null }
 */
function validateLength(value, options = {}) {
  const { minLength, maxLength } = options;
  
  if (typeof value !== 'string') {
    return {
      isValid: false,
      error: 'Value must be a string to validate length'
    };
  }
  
  const length = value.length;
  
  if (minLength !== undefined && length < minLength) {
    return {
      isValid: false,
      error: `String length must be at least ${minLength} characters (got ${length})`
    };
  }
  
  if (maxLength !== undefined && length > maxLength) {
    return {
      isValid: false,
      error: `String length must not exceed ${maxLength} characters (got ${length})`
    };
  }
  
  return {
    isValid: true,
    error: null
  };
}

/**
 * Sanitizes input by removing potentially harmful characters and trimming whitespace
 * @param {string} input - The input string to sanitize
 * @returns {string} - The sanitized string
 */
function sanitizeInput(input) {
  if (typeof input !== 'string') {
    return input;
  }
  
  // Trim whitespace
  let sanitized = input.trim();
  
  // Remove potentially harmful HTML/script characters
  sanitized = sanitized
    .replace(/[<>"']/g, '') // Remove angle brackets and quotes
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+\s*=/gi, ''); // Remove event handlers
  
  return sanitized;
}

module.exports = {
  validateRequiredFields,
  validateType,
  validateLength,
  sanitizeInput
};
