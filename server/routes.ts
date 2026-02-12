import type { Express } from "express";
import type { Server } from "http";
import { api } from "@shared/routes";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";
import { storage } from "./storage";
import { insertProfileSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  await setupAuth(app);
  registerAuthRoutes(app);

  app.get("/api/profile", (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    // Replit Auth user might have id or other properties depending on implementation
    const userId = (req.user as any).id || (req.user as any).uid;
    storage.getProfile(userId).then((profile) => {
      res.json(profile);
    });
  });

  app.patch("/api/profile", (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const result = insertProfileSchema.partial().safeParse(req.body);
    if (!result.success) return res.status(400).json(result.error);
    const userId = (req.user as any).id || (req.user as any).uid;
    storage.updateProfile(userId, result.data).then((profile) => {
      res.json(profile);
    });
  });

  app.get(api.health.get.path, (_req, res) => {
    res.json({ ok: true });
  });

  return httpServer;
}
