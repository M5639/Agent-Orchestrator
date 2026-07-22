import { pgTable, text, serial, integer, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const marketplaceListingsTable = pgTable("marketplace_listings", {
  id: serial("id").primaryKey(),
  agentId: integer("agent_id"),
  name: text("name").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  author: text("author").notNull().default("AgentOS User"),
  rating: real("rating").notNull().default(0),
  installs: integer("installs").notNull().default(0),
  price: real("price").notNull().default(0),
  avatarColor: text("avatar_color").notNull().default("#7C3AED"),
  tags: text("tags").array().notNull().default([]),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertMarketplaceListingSchema = createInsertSchema(marketplaceListingsTable).omit({ id: true, createdAt: true });
export type InsertMarketplaceListing = z.infer<typeof insertMarketplaceListingSchema>;
export type MarketplaceListing = typeof marketplaceListingsTable.$inferSelect;
