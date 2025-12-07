import { Elysia } from 'elysia';
import type { Logger } from '../../../infrastructure/logging/logger';

export const createLoggingMiddleware = (logger: Logger) => {
  return new Elysia({ name: 'logging' })
    .derive(() => {
      return {
        startTime: Date.now()
      };
    })
    .onBeforeHandle(({ request }) => {
      const method = request.method;
      const url = new URL(request.url);
      const userAgent = request.headers.get('user-agent') || 'unknown';
      const ip = request.headers.get('x-forwarded-for') ||
        request.headers.get('x-real-ip') ||
        'unknown';

      logger.info(`${method} ${url.pathname} - Request started - IP: ${ip} - UA: ${userAgent}`);
    })
    .onAfterHandle(({ request, set, startTime }) => {
      const duration = Date.now() - startTime;
      const method = request.method;
      const url = new URL(request.url);
      const status = set.status || 200;

      logger.info(`${method} ${url.pathname} - ${status} (${duration}ms)`);
    })
    .onError(({ error, request, set }) => {
      const method = request.method;
      const url = new URL(request.url);
      const status = set.status || 500;

      // Handle different Elysia error types
      let errorMessage = 'Unknown error';
      if (error && typeof error === 'object') {
        if ('message' in error && error.message) {
          errorMessage = String(error.message);
        } else if ('status' in error) {
          errorMessage = `HTTP Error ${error.status}`;
        } else {
          errorMessage = String(error);
        }
      } else if (typeof error === 'string') {
        errorMessage = error;
      }

      // Only pass Error instances to logger.error
      if (error && error instanceof Error) {
        logger.error(`${method} ${url.pathname} - ${status} - Error: ${errorMessage}`, error);
      } else {
        logger.error(`${method} ${url.pathname} - ${status} - Error: ${errorMessage}`);
      }
    });
};