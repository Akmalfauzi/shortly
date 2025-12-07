export interface ApiResponse<T = never> {
  success: boolean;
  message: string;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
  timestamp: string;
}

export class ApiResponseBuilder {
  static success<T>(message: string, data?: T): ApiResponse<T> {
    return {
      success: true,
      message,
      data,
      timestamp: new Date().toISOString()
    };
  }

  static error(message: string, code?: string): ApiResponse {
    return {
      success: false,
      message,
      error: {
        code: code || 'INTERNAL_ERROR',
        message
      },
      timestamp: new Date().toISOString()
    };
  }
}