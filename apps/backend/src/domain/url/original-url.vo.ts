export class OriginalUrl {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
    this.validate();
  }

  public static create(value: string): OriginalUrl {
    const normalizedUrl = this.normalizeUrl(value);
    return new OriginalUrl(normalizedUrl);
  }

  private static normalizeUrl(url: string): string {
    // Remove whitespace and control characters
    url = url.trim().replace(/[\x00-\x1F\x7F]/g, '');

    // Basic sanity check
    if (!url || url.length < 3) {
      throw new Error('URL is too short or invalid');
    }

    // Add protocol if missing
    if (!url.match(/^https?:\/\//)) {
      url = `https://${url}`;
    }

    return url;
  }

  private validate(): void {
    try {
      const url = new URL(this._value);

      // Protocol validation
      if (!['http:', 'https:'].includes(url.protocol)) {
        throw new Error('Only HTTP and HTTPS protocols are allowed');
      }

      // Hostname validation - must be valid
      if (!url.hostname) {
        throw new Error('Invalid hostname');
      }

      // Check hostname follows RFC standards
      // Valid hostname can contain letters, digits, hyphens, and dots
      // Cannot start or end with hyphen or dot
      const hostnameRegex = /^[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?)*$/;
      if (!hostnameRegex.test(url.hostname)) {
        throw new Error('Invalid hostname format');
      }

      // Domain validation for common patterns
      if (url.hostname.length > 253) {
        throw new Error('Hostname too long');
      }

      // Each label in hostname must be valid
      const labels = url.hostname.split('.');
      for (const label of labels) {
        if (label.length === 0 || label.length > 63) {
          throw new Error('Invalid hostname label length');
        }
      }

    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Invalid URL format: ${error.message}`);
      }
      throw new Error('Invalid URL format');
    }

    // Additional validation
    if (this._value.length > 2048) {
      throw new Error('URL is too long (max 2048 characters)');
    }
  }

  get value(): string {
    return this._value;
  }

  public equals(other: OriginalUrl): boolean {
    return this._value === other.value;
  }

  public toString(): string {
    return this._value;
  }
}