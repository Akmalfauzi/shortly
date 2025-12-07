import { rateLimit } from 'elysia-rate-limit';
import { AppConfig } from '../../../config/app.config';
import { ApiResponseBuilder } from '../responses/api-response';

// General rate limit configuration
export const rateLimitMiddleware = rateLimit({
  max: AppConfig.RATE_LIMIT_MAX_REQUESTS,
  duration: AppConfig.RATE_LIMIT_WINDOW_MS,
  scoping: 'global',
  countFailedRequest: false,
  headers: true,
  generator: (request) => {
    const ip = request.headers.get('x-forwarded-for') ||
      request.headers.get('x-real-ip') ||
      'unknown';
    return ip;
  },
  errorResponse: JSON.stringify(ApiResponseBuilder.error(
    'Too many requests, please try again later.',
    'RATE_LIMIT_EXCEEDED'
  )),
});

// Strict rate limit for sensitive endpoints (like URL creation)
export const strictRateLimit = rateLimit({
  max: 10, // 10 requests
  duration: 60 * 1000, // per minute
  scoping: 'global',
  countFailedRequest: false,
  headers: true,
  generator: (request) => {
    const ip = request.headers.get('x-forwarded-for') ||
      request.headers.get('x-real-ip') ||
      'unknown';
    return ip;
  },
  errorResponse: JSON.stringify(ApiResponseBuilder.error(
    'Too many URL creation requests, please slow down.',
    'RATE_LIMIT_EXCEEDED'
  )),
});