export const Env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: Number(process.env.PORT) || 3000,
  DATABASE_URL: process.env.DATABASE_URL!,
  REDIS_URL: process.env.REDIS_URL,
  BASE_URL: process.env.BASE_URL || 'http://localhost:3000',
  CORS_ORIGIN: process.env.CORS_ORIGIN || true,
  JWT_SECRET: process.env.JWT_SECRET || 'your-secret-key',
  CACHE_TTL: Number(process.env.CACHE_TTL) || 3600,
  API_VERSION: process.env.API_VERSION || 'v1',
  SWAGGER_PATH: process.env.SWAGGER_PATH || '/docs',
  RATE_LIMIT_MAX_REQUESTS: Number(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  RATE_LIMIT_WINDOW_MS: Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000 // 15 minutes
} as const;