import { Elysia } from 'elysia';
import { ErrorMapper } from '../errors/error-mapper';
import { ApiResponseBuilder } from '../responses/api-response';
import type { Logger } from '../../../infrastructure/logging/logger';

export const createErrorHandlerMiddleware = (logger: Logger) => {
  return new Elysia({ name: 'error-handler' })
    .onError(({ error, set }) => {
      // Log error object with details
      logger.errorObject(error);

      const httpError = ErrorMapper.toHttpError(error);
      set.status = httpError.status;

      return ApiResponseBuilder.error(httpError.message, httpError.code);
    });
};