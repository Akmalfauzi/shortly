export class CreateShortUrlDto {
  public readonly originalUrl: string;

  constructor(originalUrl: string) {
    this.originalUrl = originalUrl;
  }
}