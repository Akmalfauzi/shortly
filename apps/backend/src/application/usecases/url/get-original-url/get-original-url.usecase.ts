import { ShortUrlCode } from '../../../../domain/url/short-url-code.vo';
import type { IUrlRepository } from '../../../repositories/url/url.repository';
import type { Result } from '../../../shared/types/result.type';
import type { ShortUrl } from '../../../../domain/url/short-url.entity';
import { NotFoundError } from '../../../../domain/shared/errors/not-found.error';
import { GetOriginalUrlDto } from './get-original-url.dto';

export class GetOriginalUrlUseCase {
  constructor(private readonly urlRepository: IUrlRepository) {}

  async execute(dto: GetOriginalUrlDto): Promise<Result<ShortUrl, Error>> {
    try {
      if (!dto.shortCode || dto.shortCode.length < 1) {
        return {
          success: false,
          error: new Error('Short code is required')
        };
      }

      const shortCode = ShortUrlCode.create(dto.shortCode);
      const url = await this.urlRepository.findByShortCode(shortCode);

      if (!url) {
        return {
          success: false,
          error: new NotFoundError('Short URL', dto.shortCode)
        };
      }

      await this.urlRepository.incrementClickCount(url.id);

      return {
        success: true,
        data: url
      };
    } catch (error) {
      return {
        success: false,
        error: error as Error
      };
    }
  }
}