export const Messages = {
  URL: {
    CREATED: 'Short URL created successfully',
    NOT_FOUND: 'Short URL not found',
    INVALID: 'Invalid URL format',
    ALREADY_EXISTS: 'URL already shortened',
    GENERATION_FAILED: 'Failed to generate short code'
  },
  VALIDATION: {
    REQUIRED: 'This field is required',
    INVALID_URL: 'Please provide a valid URL',
    SHORT_CODE_LENGTH: 'Short code must be between 3 and 10 characters'
  },
  SERVER: {
    INTERNAL_ERROR: 'Internal server error',
    DATABASE_ERROR: 'Database operation failed'
  }
} as const;