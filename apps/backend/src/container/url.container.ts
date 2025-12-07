import { UrlDrizzleRepository } from '../infrastructure/repositories/url/url-drizzle.repository';
import { RedisCache } from '../infrastructure/cache/redis-cache';
import { CreateShortUrlUseCase } from '../application/usecases/url/create-short-url/create-short-url.usecase';
import { GetOriginalUrlUseCase } from '../application/usecases/url/get-original-url/get-original-url.usecase';
import { loggers } from './logger.container';

// Infrastructure
export const urlRepository = new UrlDrizzleRepository();
export const cache = new RedisCache();

// Application
export const createShortUrlUseCase = new CreateShortUrlUseCase(urlRepository);
export const getOriginalUrlUseCase = new GetOriginalUrlUseCase(urlRepository);

// Export loggers
export const { app, url, errorHandler } = loggers;