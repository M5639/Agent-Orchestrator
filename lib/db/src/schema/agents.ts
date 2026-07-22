import { pgTable, text, serial, integer, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const agentsTable = pgTable("agents", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull().default(""),
  status: text("status").notNull().default("draft"), // active | inactive | draft
  category: text("category").notNull().default("general"),
  model: text("model").notNull().default("gpt-4o"),
  systemPrompt: text("system_prompt").notNull().default(""),
  personality: text("personality"),
  goals: text("goals").array().notNull().default([]),
  rules: text("rules").array().notNull().default([]),
  avatarUrl: text("avatar_url"),
  avatarColor: text("avatar_color").notNull().default("#7C3AED"),
  totalConversations: integer("total_conversations").notNull().default(0),
  totalMessages: integer("total_messages").notNull().default(0),
  successRate: real("success_rate"),
  avgResponseMs: real("avg_response_ms"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertAgentSchema = createInsertSchema(agentsTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertAgent = z.infer<typeof insertAgentSchema>;
export type Agent = typeof agentsTable.$inferSelect;
