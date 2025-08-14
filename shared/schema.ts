import { sql } from "drizzle-orm";
import { pgTable, text, varchar, json, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const templates = pgTable("templates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  subject: text("subject"),
  preheader: text("preheader"),
  content: json("content").notNull(), // JSON structure of email components
  isAMP: boolean("is_amp").default(false),
  userId: varchar("user_id").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const mergeFields = pgTable("merge_fields", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  displayName: text("display_name").notNull(),
  defaultValue: text("default_value"),
  type: text("type").notNull(), // text, email, date, number
  userId: varchar("user_id").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
});

export const emailExports = pgTable("email_exports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  templateId: varchar("template_id").references(() => templates.id),
  format: text("format").notNull(), // html, amp, text
  content: text("content").notNull(),
  userId: varchar("user_id").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  templates: many(templates),
  mergeFields: many(mergeFields),
  emailExports: many(emailExports),
}));

export const templatesRelations = relations(templates, ({ one, many }) => ({
  user: one(users, {
    fields: [templates.userId],
    references: [users.id],
  }),
  exports: many(emailExports),
}));

export const mergeFieldsRelations = relations(mergeFields, ({ one }) => ({
  user: one(users, {
    fields: [mergeFields.userId],
    references: [users.id],
  }),
}));

export const emailExportsRelations = relations(emailExports, ({ one }) => ({
  template: one(templates, {
    fields: [emailExports.templateId],
    references: [templates.id],
  }),
  user: one(users, {
    fields: [emailExports.userId],
    references: [users.id],
  }),
}));

// Schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  email: true,
  firstName: true,
  lastName: true,
});

export const insertTemplateSchema = createInsertSchema(templates).pick({
  name: true,
  description: true,
  subject: true,
  preheader: true,
  content: true,
  isAMP: true,
  userId: true,
});

export const insertMergeFieldSchema = createInsertSchema(mergeFields).pick({
  name: true,
  displayName: true,
  defaultValue: true,
  type: true,
  userId: true,
});

export const insertEmailExportSchema = createInsertSchema(emailExports).pick({
  templateId: true,
  format: true,
  content: true,
  userId: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Template = typeof templates.$inferSelect;
export type InsertTemplate = z.infer<typeof insertTemplateSchema>;

export type MergeField = typeof mergeFields.$inferSelect;
export type InsertMergeField = z.infer<typeof insertMergeFieldSchema>;

export type EmailExport = typeof emailExports.$inferSelect;
export type InsertEmailExport = z.infer<typeof insertEmailExportSchema>;
