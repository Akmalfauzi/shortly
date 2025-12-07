import type { ShortUrlCode } from './short-url-code.vo';
import type { OriginalUrl } from './original-url.vo';

export class ShortUrl {
  private constructor(
    private readonly _id: string,
    private readonly _originalUrl: OriginalUrl,
    private readonly _shortCode: ShortUrlCode,
    private _clickCount: number,
    private readonly _createdAt: Date,
    private _updatedAt: Date
  ) {}

  public static create(
    id: string,
    originalUrl: OriginalUrl,
    shortCode: ShortUrlCode,
    clickCount: number = 0,
    createdAt: Date = new Date(),
    updatedAt: Date = new Date()
  ): ShortUrl {
    return new ShortUrl(id, originalUrl, shortCode, clickCount, createdAt, updatedAt);
  }

  get id(): string {
    return this._id;
  }

  get originalUrl(): OriginalUrl {
    return this._originalUrl;
  }

  get shortCode(): ShortUrlCode {
    return this._shortCode;
  }

  get clickCount(): number {
    return this._clickCount;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  public incrementClickCount(): void {
    this._clickCount++;
    this._updatedAt = new Date();
  }

  public updateClickCount(count: number): void {
    this._clickCount = count;
    this._updatedAt = new Date();
  }
}