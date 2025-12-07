import type { ShortUrl } from '../../../domain/url/short-url.entity';

export interface ShortUrlResponse {
  id: string;
  originalUrl: string;
  shortCode: string;
  clickCount: number;
  createdAt: string;
  updatedAt: string;
}

export class UrlResponseMapper {
  static toResponse(shortUrl: ShortUrl): ShortUrlResponse {
    return {
      id: shortUrl.id,
      originalUrl: shortUrl.originalUrl.value,
      shortCode: shortUrl.shortCode.value,
      clickCount: shortUrl.clickCount,
      createdAt: shortUrl.createdAt.toISOString(),
      updatedAt: shortUrl.updatedAt.toISOString()
    };
  }

  static toFullUrl(shortUrl: ShortUrl, baseUrl: string): ShortUrlResponse & { fullShortUrl: string } {
    const response = this.toResponse(shortUrl);
    return {
      ...response,
      fullShortUrl: `${baseUrl}/${response.shortCode}`
    };
  }
}