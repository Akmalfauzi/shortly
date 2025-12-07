import { Elysia } from 'elysia';
import { swaggerConfig } from './docs/swagger';
import { corsMiddleware } from './middlewares/cors.middleware';
import { loggers } from '../../container/logger.container';
import { createErrorHandlerMiddleware } from './middlewares/error-handler.middleware';
import { createLoggingMiddleware } from './middlewares/logging.middleware';

export function createApp() {
  const app = new Elysia()
    .use(corsMiddleware)
    .use(swaggerConfig)
    .use(createErrorHandlerMiddleware(loggers.errorHandler))
    .use(createLoggingMiddleware(loggers.app));

  return app;
}