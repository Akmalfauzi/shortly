import { Elysia } from 'elysia';
import { createApp } from '../presentation/http/app';
import { registerUrlRoutes } from '../presentation/http/routes/url.routes';
import { app as appLogger, createShortUrlUseCase, getOriginalUrlUseCase } from './url.container';
import { AppConfig } from '../config/app.config';

export function createApplication(): Elysia {
  // Create base app with all middleware (CORS, Swagger, Error Handler, Logging)
  // Logger sudah di-handle di dalam createApp()
  const app = createApp();

  // Register all routes with their dependencies
  registerUrlRoutes(app, createShortUrlUseCase, getOriginalUrlUseCase);

  // Add startup logging hook
  app.onStart(() => {
    appLogger.info(`🦊 Backend running at ${AppConfig.PORT}`);
    appLogger.info(`📚 Swagger UI available at http://localhost:${AppConfig.PORT}${AppConfig.SWAGGER_PATH}`);
    appLogger.info(`🔗 Base URL: ${AppConfig.BASE_URL}`);
    appLogger.info(`📡 API Version: ${AppConfig.API_VERSION}`);
  });

  return app;
}