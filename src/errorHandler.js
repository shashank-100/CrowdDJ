/**
 * Error Handler Module
 * Provides centralized error handling, custom error classes, and error middleware
 */

/**
 * Standard error response shape
 * @typedef {Object} ErrorResponse
 * @property {boolean} success - Always false for error responses
 * @property {Object} error - Error details
 * @property {string} error.code - Error code (e.g., 'VALIDATION_ERROR', 'NOT_FOUND', 'INTERNAL_ERROR')
 * @property {string} error.message - Human-readable error message
 */

/**
 * Custom error class for validation errors
 */
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
    this.code = 'VALIDATION_ERROR';
    this.statusCode = 400;
  }
}

/**
 * Custom error class for not found errors
 */
class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = 'NotFoundError';
    this.code = 'NOT_FOUND';
    this.statusCode = 404;
  }
}

/**
 * Custom error class for internal server errors
 */
class InternalError extends Error {
  constructor(message) {
    super(message);
    this.name = 'InternalError';
    this.code = 'INTERNAL_ERROR';
    this.statusCode = 500;
  }
}

/**
 * Creates a standard error response object
 * @param {string} code - Error code
 * @param {string} message - Error message
 * @returns {ErrorResponse} Standard error response
 */
function createErrorResponse(code, message) {
  return {
    success: false,
    error: {
      code,
      message
    }
  };
}

/**
 * Error middleware for Express
 * Handles errors and sends standardized error responses
 * @param {Error} err - The error object
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
function errorMiddleware(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const code = err.code || 'INTERNAL_ERROR';
  const message = err.message || 'An unexpected error occurred';

  const errorResponse = createErrorResponse(code, message);

  res.status(statusCode).json(errorResponse);
}

module.exports = {
  ValidationError,
  NotFoundError,
  InternalError,
  createErrorResponse,
  errorMiddleware
};
