import { createErrorHandlerMiddleware } from '../presentation/http/middlewares/error-handler.middleware';
import { createLoggingMiddleware } from '../presentation/http/middlewares/logging.middleware';
import { app, errorHandler } from './url.container';

export const middleware = {
  errorHandler: createErrorHandlerMiddleware(errorHandler),
  logging: (logger = app) => createLoggingMiddleware(logger)
} as const;