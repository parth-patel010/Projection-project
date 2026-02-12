import { type User, type InsertUser, type Profile, type InsertProfile } from "@shared/schema";
import { randomUUID } from "crypto";

// Note: App storage is not used for auth (Replit Auth has its own storage module).

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getProfile(userId: string): Promise<Profile | undefined>;
  updateProfile(userId: string, profile: Partial<InsertProfile>): Promise<Profile>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private profiles: Map<string, Profile>;

  constructor() {
    this.users = new Map();
    this.profiles = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find((user) => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);

    // Create a default profile
    const profile: Profile = {
      id: randomUUID(),
      userId: id,
      name: insertUser.username,
      role: "OPERATIVE",
      bio: "CLASSIFIED",
      imageUrl: null,
      socialLinks: {},
      theme: "tactical-dark",
    };
    this.profiles.set(id, profile);

    return user;
  }

  async getProfile(userId: string): Promise<Profile | undefined> {
    return Array.from(this.profiles.values()).find((p) => p.userId === userId);
  }

  async updateProfile(userId: string, update: Partial<InsertProfile>): Promise<Profile> {
    const existing = Array.from(this.profiles.values()).find(p => p.userId === userId);
    if (!existing) {
      throw new Error("Profile not found");
    }
    const updated = { ...existing, ...update } as Profile;
    this.profiles.set(existing.id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
