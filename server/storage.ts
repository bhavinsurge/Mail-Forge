import { 
  users, 
  templates, 
  mergeFields, 
  emailExports,
  type User, 
  type InsertUser,
  type Template,
  type InsertTemplate,
  type MergeField,
  type InsertMergeField,
  type EmailExport,
  type InsertEmailExport
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Template methods
  getTemplate(id: string): Promise<Template | undefined>;
  getTemplatesByUser(userId: string): Promise<Template[]>;
  createTemplate(template: InsertTemplate): Promise<Template>;
  updateTemplate(id: string, template: Partial<InsertTemplate>): Promise<Template>;
  deleteTemplate(id: string): Promise<void>;
  
  // Merge field methods
  getMergeFieldsByUser(userId: string): Promise<MergeField[]>;
  createMergeField(mergeField: InsertMergeField): Promise<MergeField>;
  updateMergeField(id: string, mergeField: Partial<InsertMergeField>): Promise<MergeField>;
  deleteMergeField(id: string): Promise<void>;
  
  // Email export methods
  getEmailExport(id: string): Promise<EmailExport | undefined>;
  getEmailExportsByTemplate(templateId: string): Promise<EmailExport[]>;
  createEmailExport(emailExport: InsertEmailExport): Promise<EmailExport>;
  deleteEmailExport(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Template methods
  async getTemplate(id: string): Promise<Template | undefined> {
    const [template] = await db.select().from(templates).where(eq(templates.id, id));
    return template || undefined;
  }

  async getTemplatesByUser(userId: string): Promise<Template[]> {
    return await db
      .select()
      .from(templates)
      .where(eq(templates.userId, userId))
      .orderBy(desc(templates.updatedAt));
  }

  async createTemplate(template: InsertTemplate): Promise<Template> {
    const [newTemplate] = await db.insert(templates).values(template).returning();
    return newTemplate;
  }

  async updateTemplate(id: string, template: Partial<InsertTemplate>): Promise<Template> {
    const [updatedTemplate] = await db
      .update(templates)
      .set({ ...template, updatedAt: new Date() })
      .where(eq(templates.id, id))
      .returning();
    return updatedTemplate;
  }

  async deleteTemplate(id: string): Promise<void> {
    await db.delete(templates).where(eq(templates.id, id));
  }

  // Merge field methods
  async getMergeFieldsByUser(userId: string): Promise<MergeField[]> {
    return await db
      .select()
      .from(mergeFields)
      .where(eq(mergeFields.userId, userId))
      .orderBy(mergeFields.name);
  }

  async createMergeField(mergeField: InsertMergeField): Promise<MergeField> {
    const [newMergeField] = await db.insert(mergeFields).values(mergeField).returning();
    return newMergeField;
  }

  async updateMergeField(id: string, mergeField: Partial<InsertMergeField>): Promise<MergeField> {
    const [updatedMergeField] = await db
      .update(mergeFields)
      .set(mergeField)
      .where(eq(mergeFields.id, id))
      .returning();
    return updatedMergeField;
  }

  async deleteMergeField(id: string): Promise<void> {
    await db.delete(mergeFields).where(eq(mergeFields.id, id));
  }

  // Email export methods
  async getEmailExport(id: string): Promise<EmailExport | undefined> {
    const [emailExport] = await db.select().from(emailExports).where(eq(emailExports.id, id));
    return emailExport || undefined;
  }

  async getEmailExportsByTemplate(templateId: string): Promise<EmailExport[]> {
    return await db
      .select()
      .from(emailExports)
      .where(eq(emailExports.templateId, templateId))
      .orderBy(desc(emailExports.createdAt));
  }

  async createEmailExport(emailExport: InsertEmailExport): Promise<EmailExport> {
    const [newEmailExport] = await db.insert(emailExports).values(emailExport).returning();
    return newEmailExport;
  }

  async deleteEmailExport(id: string): Promise<void> {
    await db.delete(emailExports).where(eq(emailExports.id, id));
  }
}

export const storage = new DatabaseStorage();
