import { URL_CONSTANTS } from '../shared/constants/url.constants';

export class ShortUrlCode {
  private readonly _value: string;

  private constructor(value: string) {
    this._value = value;
    this.validate();
  }

  public static create(value: string): ShortUrlCode {
    return new ShortUrlCode(value);
  }

  public static generate(): ShortUrlCode {
    const characters = URL_CONSTANTS.SHORT_CODE_CHARS;
    let shortCode = '';

    for (let i = 0; i < URL_CONSTANTS.SHORT_CODE_LENGTH.DEFAULT; i++) {
      shortCode += characters.charAt(Math.floor(Math.random() * characters.length));
    }

    return new ShortUrlCode(shortCode);
  }

  private validate(): void {
    if (this._value.length < URL_CONSTANTS.SHORT_CODE_LENGTH.MIN ||
        this._value.length > URL_CONSTANTS.SHORT_CODE_LENGTH.MAX) {
      throw new Error(`Short URL code must be between ${URL_CONSTANTS.SHORT_CODE_LENGTH.MIN} and ${URL_CONSTANTS.SHORT_CODE_LENGTH.MAX} characters`);
    }

    if (!/^[a-zA-Z0-9]+$/.test(this._value)) {
      throw new Error('Short URL code can only contain alphanumeric characters');
    }
  }

  get value(): string {
    return this._value;
  }

  public equals(other: ShortUrlCode): boolean {
    return this._value === other.value;
  }

  public toString(): string {
    return this._value;
  }
}