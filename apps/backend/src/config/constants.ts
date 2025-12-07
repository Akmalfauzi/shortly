import { AppConfig } from './app.config';

export const API = {
  VERSION: AppConfig.API_VERSION,
  BASE_PATH: `/api/${AppConfig.API_VERSION}`,
  SWAGGER_PATH: AppConfig.SWAGGER_PATH
} as const;

export const ROUTES = {
  URLS: '/urls',
  REDIRECT: '/:shortCode'
} as const;