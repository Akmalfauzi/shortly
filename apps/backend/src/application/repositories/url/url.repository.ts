import type { ShortUrl } from '../../../domain/url/short-url.entity';
import type { ShortUrlCode } from '../../../domain/url/short-url-code.vo';
import type { OriginalUrl } from '../../../domain/url/original-url.vo';

export interface IUrlRepository {
  create(originalUrl: OriginalUrl, shortCode: ShortUrlCode): Promise<ShortUrl>;
  findByShortCode(shortCode: ShortUrlCode): Promise<ShortUrl | null>;
  findById(id: string): Promise<ShortUrl | null>;
  findByOriginalUrl(originalUrl: OriginalUrl): Promise<ShortUrl | null>;
  incrementClickCount(id: string): Promise<void>;
  updateClickCount(id: string, count: number): Promise<void>;
}