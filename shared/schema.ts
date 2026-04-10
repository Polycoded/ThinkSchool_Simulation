import { z } from "zod";

// Game session type (pure in-memory, no DB)
export interface GameSession {
  id: number;
  phase: number;
  runway: number;
  control: number;
  moat: number;
  status: string;
  history: string;
}

export type InsertSession = Omit<GameSession, "id">;

export const evaluateRequestSchema = z.object({
  sessionId: z.number(),
  phase: z.number().min(1).max(3),
  lever1: z.string(),
  lever2: z.string(),
  lever3: z.string(),
});
export type EvaluateRequest = z.infer<typeof evaluateRequestSchema>;

export const geminiResponseSchema = z.object({
  anti_hint: z.string(),
  brutal_feedback: z.string(),
  runway_impact: z.number(),
  control_impact: z.number(),
  moat_impact: z.number(),
  passed_phase: z.boolean(),
});
export type GeminiResponse = z.infer<typeof geminiResponseSchema>;
