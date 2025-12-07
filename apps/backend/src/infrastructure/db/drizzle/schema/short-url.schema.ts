import { pgTable, text, timestamp, uuid, varchar, integer } from "drizzle-orm/pg-core";

export const urls = pgTable("urls", {
  id: uuid("id").defaultRandom().primaryKey(),
  originalUrl: text("original_url").notNull(),
  shortCode: varchar("short_code", { length: 10 }).notNull().unique(),
  clickCount: integer("click_count").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type ShortUrlSchema = typeof urls.$inferSelect;
export type NewUrlSchema = typeof urls.$inferInsert;