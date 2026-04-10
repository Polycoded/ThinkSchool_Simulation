// Pure in-memory store — no native SQLite needed.
// Game sessions are ephemeral (one browser session = one game run).
import type { GameSession, InsertSession } from "@shared/schema";

let nextId = 1;
const sessions = new Map<number, GameSession>();

export interface IStorage {
  createSession(): GameSession;
  getSession(id: number): GameSession | undefined;
  updateSession(id: number, data: Partial<InsertSession>): GameSession | undefined;
}

export const storage: IStorage = {
  createSession(): GameSession {
    const session: GameSession = {
      id: nextId++,
      phase: 1,
      runway: 100,
      control: 0,
      moat: 0,
      status: "active",
      history: "[]",
    };
    sessions.set(session.id, session);
    return session;
  },

  getSession(id: number): GameSession | undefined {
    return sessions.get(id);
  },

  updateSession(id: number, data: Partial<InsertSession>): GameSession | undefined {
    const existing = sessions.get(id);
    if (!existing) return undefined;
    const updated: GameSession = { ...existing, ...data };
    sessions.set(id, updated);
    return updated;
  },
};
