import { NotFoundError } from '../../../domain/shared/errors/not-found.error';
import { HttpStatus } from '../constants/http-status';

export class ErrorMapper {
  static toHttpError(error: any): { status: number; message: string; code?: string } {
    // Handle null/undefined errors
    if (!error) {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Unknown error occurred',
        code: 'UNKNOWN_ERROR'
      };
    }

    // Handle NotFoundError instances
    if (error instanceof NotFoundError) {
      return {
        status: HttpStatus.NOT_FOUND,
        message: error.message || 'Resource not found',
        code: error.code || 'NOT_FOUND'
      };
    }

    // Handle other domain errors
    if (error instanceof Error && error.name === 'DomainError') {
      return {
        status: HttpStatus.BAD_REQUEST,
        message: error.message || 'Domain error occurred',
        code: 'DOMAIN_ERROR'
      };
    }

    // Handle validation errors (common in Elysia)
    if (error.type === 'validation' || error.name === 'ValidationError') {
      return {
        status: HttpStatus.BAD_REQUEST,
        message: error.message || 'Validation failed',
        code: 'VALIDATION_ERROR'
      };
    }

    // Handle generic Error instances
    if (error instanceof Error) {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: error.message || 'Internal server error',
        code: 'INTERNAL_ERROR'
      };
    }

    // Handle any other error structure
    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      message: error.message || error.toString() || 'Internal server error',
      code: 'INTERNAL_ERROR'
    };
  }
}