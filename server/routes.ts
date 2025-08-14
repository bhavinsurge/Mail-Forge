import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTemplateSchema, insertMergeFieldSchema, insertEmailExportSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Template routes
  app.get("/api/templates", async (req, res) => {
    try {
      const userId = req.query.userId as string;
      if (!userId) {
        return res.status(400).json({ message: "User ID required" });
      }
      
      const templates = await storage.getTemplatesByUser(userId);
      res.json(templates);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch templates" });
    }
  });

  app.get("/api/templates/:id", async (req, res) => {
    try {
      const template = await storage.getTemplate(req.params.id);
      if (!template) {
        return res.status(404).json({ message: "Template not found" });
      }
      res.json(template);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch template" });
    }
  });

  app.post("/api/templates", async (req, res) => {
    try {
      const templateData = insertTemplateSchema.parse(req.body);
      const template = await storage.createTemplate(templateData);
      res.status(201).json(template);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid template data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create template" });
    }
  });

  app.put("/api/templates/:id", async (req, res) => {
    try {
      const templateData = insertTemplateSchema.partial().parse(req.body);
      const template = await storage.updateTemplate(req.params.id, templateData);
      res.json(template);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid template data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update template" });
    }
  });

  app.delete("/api/templates/:id", async (req, res) => {
    try {
      await storage.deleteTemplate(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete template" });
    }
  });

  // Merge field routes
  app.get("/api/merge-fields", async (req, res) => {
    try {
      const userId = req.query.userId as string;
      if (!userId) {
        return res.status(400).json({ message: "User ID required" });
      }
      
      const mergeFields = await storage.getMergeFieldsByUser(userId);
      res.json(mergeFields);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch merge fields" });
    }
  });

  app.post("/api/merge-fields", async (req, res) => {
    try {
      const mergeFieldData = insertMergeFieldSchema.parse(req.body);
      const mergeField = await storage.createMergeField(mergeFieldData);
      res.status(201).json(mergeField);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid merge field data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create merge field" });
    }
  });

  app.put("/api/merge-fields/:id", async (req, res) => {
    try {
      const mergeFieldData = insertMergeFieldSchema.partial().parse(req.body);
      const mergeField = await storage.updateMergeField(req.params.id, mergeFieldData);
      res.json(mergeField);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid merge field data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update merge field" });
    }
  });

  app.delete("/api/merge-fields/:id", async (req, res) => {
    try {
      await storage.deleteMergeField(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete merge field" });
    }
  });

  // Email export routes
  app.get("/api/exports/:templateId", async (req, res) => {
    try {
      const exports = await storage.getEmailExportsByTemplate(req.params.templateId);
      res.json(exports);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch exports" });
    }
  });

  app.post("/api/exports", async (req, res) => {
    try {
      const exportData = insertEmailExportSchema.parse(req.body);
      const emailExport = await storage.createEmailExport(exportData);
      res.status(201).json(emailExport);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid export data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create export" });
    }
  });

  app.delete("/api/exports/:id", async (req, res) => {
    try {
      await storage.deleteEmailExport(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete export" });
    }
  });

  // Template validation route
  app.post("/api/validate-amp", async (req, res) => {
    try {
      const { content } = req.body;
      // Basic AMP validation - in production, use amp-validator
      const isValid = content && typeof content === 'string' && content.includes('⚡');
      res.json({ isValid, errors: isValid ? [] : ['Invalid AMP format'] });
    } catch (error) {
      res.status(500).json({ message: "Failed to validate AMP content" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
