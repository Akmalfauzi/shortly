import { Logger } from '../infrastructure/logging/logger';

// Logger factory
export function createLogger(context: string): Logger {
  return new Logger(context);
}

// Pre-configured loggers
export const loggers = {
  app: createLogger('App'),
  url: createLogger('UrlService'),
  errorHandler: createLogger('ErrorHandler'),
  database: createLogger('Database'),
  auth: createLogger('Auth'),
  controller: createLogger('Controller')
} as const;