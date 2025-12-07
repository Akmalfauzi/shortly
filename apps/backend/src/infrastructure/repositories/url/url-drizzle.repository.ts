import { eq, sql } from 'drizzle-orm';
import type { IUrlRepository } from '../../../application/repositories/url/url.repository';
import { ShortUrl } from '../../../domain/url/short-url.entity';
import { ShortUrlCode } from '../../../domain/url/short-url-code.vo';
import { OriginalUrl } from '../../../domain/url/original-url.vo';
import { db } from '../../db/drizzle/client';
import { urls } from '../../db/drizzle/schema';
import type { ShortUrlSchema } from '../../db/drizzle/schema';

export class UrlDrizzleRepository implements IUrlRepository {
  async create(originalUrl: OriginalUrl, shortCode: ShortUrlCode): Promise<ShortUrl> {
    const result = await db.insert(urls).values({
      originalUrl: originalUrl.value,
      shortCode: shortCode.value,
      clickCount: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    }).returning();

    const schema = result[0] as ShortUrlSchema;

    return ShortUrl.create(
      schema.id,
      OriginalUrl.create(schema.originalUrl),
      ShortUrlCode.create(schema.shortCode),
      schema.clickCount,
      schema.createdAt,
      schema.updatedAt
    );
  }

  async findByShortCode(shortCode: ShortUrlCode): Promise<ShortUrl | null> {
    const result = await db.select()
      .from(urls)
      .where(eq(urls.shortCode, shortCode.value))
      .limit(1);

    const schema = result[0] as ShortUrlSchema | undefined;

    if (!schema) {
      return null;
    }

    return ShortUrl.create(
      schema.id,
      OriginalUrl.create(schema.originalUrl),
      ShortUrlCode.create(schema.shortCode),
      schema.clickCount,
      schema.createdAt,
      schema.updatedAt
    );
  }

  async findById(id: string): Promise<ShortUrl | null> {
    const result = await db.select()
      .from(urls)
      .where(eq(urls.id, id))
      .limit(1);

    const schema = result[0] as ShortUrlSchema | undefined;

    if (!schema) {
      return null;
    }

    return ShortUrl.create(
      schema.id,
      OriginalUrl.create(schema.originalUrl),
      ShortUrlCode.create(schema.shortCode),
      schema.clickCount,
      schema.createdAt,
      schema.updatedAt
    );
  }

  async findByOriginalUrl(originalUrl: OriginalUrl): Promise<ShortUrl | null> {
    const result = await db.select()
      .from(urls)
      .where(eq(urls.originalUrl, originalUrl.value))
      .limit(1);

    const schema = result[0] as ShortUrlSchema | undefined;

    if (!schema) {
      return null;
    }

    return ShortUrl.create(
      schema.id,
      OriginalUrl.create(schema.originalUrl),
      ShortUrlCode.create(schema.shortCode),
      schema.clickCount,
      schema.createdAt,
      schema.updatedAt
    );
  }

  async incrementClickCount(id: string): Promise<void> {
    await db.update(urls)
      .set({
        clickCount: sql`${urls.clickCount} + 1`,
        updatedAt: new Date()
      })
      .where(eq(urls.id, id));
  }

  async updateClickCount(id: string, count: number): Promise<void> {
    await db.update(urls)
      .set({
        clickCount: count,
        updatedAt: new Date()
      })
      .where(eq(urls.id, id));
  }
}