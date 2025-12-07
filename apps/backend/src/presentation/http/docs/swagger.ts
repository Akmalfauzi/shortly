import swagger from '@elysiajs/swagger';
import { AppConfig } from '../../../config/app.config';

export const swaggerConfig = swagger({
  path: AppConfig.SWAGGER_PATH,
  documentation: {
    info: {
      title: 'Shortly API',
      version: '1.0.0',
      description: 'A simple URL shortener API built with Elysia and Clean Architecture principles',
    },
    tags: [
      {
        name: 'URL',
        description: 'URL shortening operations'
      }
    ],
    servers: [
      {
        url: process.env.BASE_URL || 'http://localhost:3000',
        description: 'Development server'
      }
    ],
    components: {
      schemas: {
        CreateUrlRequest: {
          type: 'object',
          required: ['url'],
          properties: {
            url: {
              type: 'string',
              format: 'uri',
              description: 'The URL to shorten'
            }
          }
        },
        UrlResponse: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'Unique identifier'
            },
            originalUrl: {
              type: 'string',
              description: 'The original URL'
            },
            shortCode: {
              type: 'string',
              description: 'The short code'
            },
            clickCount: {
              type: 'integer',
              description: 'Number of clicks'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Creation date'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Last update date'
            }
          }
        },
        ApiResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean'
            },
            message: {
              type: 'string'
            },
            data: {
              type: 'object'
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string'
                },
                message: {
                  type: 'string'
                }
              }
            },
            timestamp: {
              type: 'string',
              format: 'date-time'
            }
          }
        }
      }
    }
  }
});