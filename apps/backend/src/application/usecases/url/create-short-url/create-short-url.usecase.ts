import { ShortUrlCode } from '../../../../domain/url/short-url-code.vo';
import { OriginalUrl } from '../../../../domain/url/original-url.vo';
import { URL_CONSTANTS } from '../../../../domain/shared/constants/url.constants';
import type { IUrlRepository } from '../../../repositories/url/url.repository';
import type { Result } from '../../../shared/types/result.type';
import type { ShortUrl } from '../../../../domain/url/short-url.entity';
import { CreateShortUrlDto } from './create-short-url.dto';

export class CreateShortUrlUseCase {
  constructor(private readonly urlRepository: IUrlRepository) {}

  async execute(dto: CreateShortUrlDto): Promise<Result<ShortUrl, Error>> {
    try {
      const originalUrl = OriginalUrl.create(dto.originalUrl);

      // Check if URL already exists
      const existingUrl = await this.urlRepository.findByOriginalUrl(originalUrl);
      if (existingUrl) {
        return {
          success: true,
          data: existingUrl
        };
      }

      // Generate unique short code
      let shortCode: ShortUrlCode;
      let attempts = 0;

      do {
        shortCode = ShortUrlCode.generate();
        const existing = await this.urlRepository.findByShortCode(shortCode);
        if (!existing) break;
        attempts++;
      } while (attempts < URL_CONSTANTS.MAX_GENERATION_ATTEMPTS);

      if (attempts >= URL_CONSTANTS.MAX_GENERATION_ATTEMPTS) {
        return {
          success: false,
          error: new Error('Failed to generate unique short code after multiple attempts')
        };
      }

      const newUrl = await this.urlRepository.create(originalUrl, shortCode);

      return {
        success: true,
        data: newUrl
      };
    } catch (error) {
      return {
        success: false,
        error: error as Error
      };
    }
  }
}