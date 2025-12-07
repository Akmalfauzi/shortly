export class GetOriginalUrlDto {
  public readonly shortCode: string;

  constructor(shortCode: string) {
    this.shortCode = shortCode;
  }
}