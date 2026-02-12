import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
export * from "./models/auth";

// Minimal schema for this UI-focused MVP.
// Auth endpoints will be provided by Replit Auth integration.

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const profiles = pgTable("profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().unique(),
  name: text("name").notNull(),
  role: text("role").notNull().default("OPERATIVE"),
  bio: text("bio").notNull().default("CLASSIFIED"),
  imageUrl: text("image_url"),
  socialLinks: jsonb("social_links").$type<{
    linkedin?: string;
    instagram?: string;
    facebook?: string;
    x?: string;
  }>().notNull().default({}),
  theme: text("theme").notNull().default("tactical-dark"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertProfileSchema = createInsertSchema(profiles).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Profile = typeof profiles.$inferSelect;
export type InsertProfile = z.infer<typeof insertProfileSchema>;

// UI contract types (used by frontend generator)
export type AuthMode = "login" | "signup";
export type ThemeMode = "tactical-dark" | "tactical-light";
