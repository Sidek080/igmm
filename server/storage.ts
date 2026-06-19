import {
  users as userSchema,
  contactSubmissions as contactSchema,
  type User,
  type InsertUser,
  type ContactSubmission,
  type InsertContactSubmission
} from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
}

/**
 * In-memory storage for Cloudflare Worker.
 * Note: Volatile, resets whenever Worker instance restarts.
 */
export class MemStorage implements IStorage {
  private users: Record<number, User> = {};
  private contactSubmissions: Record<number, ContactSubmission> = {};
  private currentUserId = 1;
  private currentContactId = 1;

  async getUser(id: number): Promise<User | undefined> {
    return this.users[id];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Object.values(this.users).find((user) => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users[id] = user;
    return user;
  }

  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = this.currentContactId++;
    const submission: ContactSubmission = {
      ...insertSubmission,
      id,
      phone: insertSubmission.phone ?? null,
      message: insertSubmission.message ?? null,
      createdAt: new Date(),
    };
    this.contactSubmissions[id] = submission;
    return submission;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return Object.values(this.contactSubmissions).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }
}

// Export singleton for use across Worker routes
export const storage = new MemStorage();
