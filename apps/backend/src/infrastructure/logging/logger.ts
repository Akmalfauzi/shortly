export enum LogLevel {
  ERROR = 'ERROR',
  WARN = 'WARN',
  INFO = 'INFO',
  DEBUG = 'DEBUG'
}

export interface ILogger {
  error(message: string, error?: Error): void;
  errorObject(error: any): void;
  warn(message: string): void;
  info(message: string): void;
  debug(message: string): void;
}

export class Logger implements ILogger {
  constructor(private readonly context: string) {}

  private formatMessage(level: LogLevel, message: string): string {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level}] [${this.context}] ${message}`;
  }

  error(message: string, error?: Error): void {
    console.error(this.formatMessage(LogLevel.ERROR, message));
    if (error) {
      console.error(error);
    }
  }

  errorObject(error: any): void {
    // Handle different error object structures
    const message = error?.message || error?.toString() || 'Unknown error occurred';
    console.error(this.formatMessage(LogLevel.ERROR, message));

    if (error?.stack) {
      console.error(error.stack);
    }

    // Log full error object for debugging in development
    if (process.env.NODE_ENV === 'development' && error) {
      console.error('Full error object:', JSON.stringify(error, null, 2));
    }
  }

  warn(message: string): void {
    console.warn(this.formatMessage(LogLevel.WARN, message));
  }

  info(message: string): void {
    console.info(this.formatMessage(LogLevel.INFO, message));
  }

  debug(message: string): void {
    if (process.env.NODE_ENV === 'development') {
      console.debug(this.formatMessage(LogLevel.DEBUG, message));
    }
  }
}