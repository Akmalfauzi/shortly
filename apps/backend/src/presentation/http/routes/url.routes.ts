import { Elysia, t } from 'elysia';
import { CreateShortUrlUseCase } from '../../../application/usecases/url/create-short-url/create-short-url.usecase';
import { GetOriginalUrlUseCase } from '../../../application/usecases/url/get-original-url/get-original-url.usecase';
import { ApiResponseBuilder } from '../responses/api-response';
import { UrlResponseMapper } from '../mappers/url-response.mapper';
import { HttpStatus } from '../constants/http-status';
import { Messages } from '../constants/messages';
import { AppConfig } from '../../../config/app.config';
import { API, ROUTES } from '../../../config/constants';
import { strictRateLimit, rateLimitMiddleware } from '../middlewares/rate-limit.middleware';

export function registerUrlRoutes(
  app: Elysia,
  createShortUrlUseCase: CreateShortUrlUseCase,
  getOriginalUrlUseCase: GetOriginalUrlUseCase
): Elysia {
  // Redirect Route (outside API versioning for clean URLs)
  app.use(rateLimitMiddleware)
    .get(ROUTES.REDIRECT, async ({ params, redirect, set }) => {
    const result = await getOriginalUrlUseCase.execute({ shortCode: params.shortCode });

    if (!result.success) {
      // Log for debugging
      console.error('Get original URL error:', result.error);
      set.status = HttpStatus.NOT_FOUND;
      return ApiResponseBuilder.error(Messages.URL.NOT_FOUND, 'NOT_FOUND');
    }

    return redirect(result.data.originalUrl.value);
  }, {
    params: t.Object({
      shortCode: t.String({
        minLength: 3,
        maxLength: 10,
        error: Messages.VALIDATION.REQUIRED
      })
    })
  });

  // API Routes under versioning
  app.group(API.BASE_PATH, (api) =>
    api.group(ROUTES.URLS, (urls) =>
      urls.use(strictRateLimit).post(
        '/',
        async ({ body, set }) => {
          const result = await createShortUrlUseCase.execute({ originalUrl: body.url });

          if (!result.success) {
            // Log the actual error for debugging
            console.error('Create short URL error:', result.error);

            if (result.error.message.includes('Invalid URL format')) {
              set.status = HttpStatus.BAD_REQUEST;
              return ApiResponseBuilder.error(Messages.URL.INVALID, 'INVALID_URL');
            }

            // Handle specific error cases
            if (result.error.message.includes('Failed to generate unique short code')) {
              set.status = HttpStatus.INTERNAL_SERVER_ERROR;
              return ApiResponseBuilder.error(Messages.URL.GENERATION_FAILED, 'GENERATION_FAILED');
            }

            set.status = HttpStatus.BAD_REQUEST;
            return ApiResponseBuilder.error(result.error.message, 'VALIDATION_ERROR');
          }

          const fullResponse = UrlResponseMapper.toFullUrl(result.data, AppConfig.BASE_URL);
          set.status = HttpStatus.CREATED;
          return ApiResponseBuilder.success(Messages.URL.CREATED, fullResponse);
        },
        {
          body: t.Object({
            url: t.String({
              minLength: 1,
              format: 'uri',
              error: Messages.VALIDATION.INVALID_URL
            })
          })
        }
      )
    )
  );

  return app;
}