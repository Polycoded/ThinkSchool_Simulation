import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { evaluateRequestSchema } from "@shared/schema";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod";
import { localEvaluate } from "./localEvaluator";

// In-memory key store (cleared on server restart)
let runtimeApiKey: string | null = process.env.GEMINI_API_KEY || null;
let demoMode = false;

const PHASE_CONTEXT: Record<number, { narrative: string; ambinaySynergy: string }> = {
  1: {
    narrative:
      "Phase 1 — The Sacrifice (Capital Rotation). April 2026, Vellore. A heatwave crashes tomato prices to ₹3/kg. Farmers are dumping crops on the highway. The user has a cold storage facility and ₹100 Lakhs.",
    ambinaySynergy:
      "Optimal Ambani synergy: Loss-Leader pricing + Individual Farmers + Subsidize Contracts. Sacrificing immediate margin to buy a monopoly on supply and aggregation rights — mirroring Dhirubhai's cardamom export credit play where he lost on spices to gain polyester import credits worth 10x more.",
  },
  2: {
    narrative:
      "Phase 2 — The Blockade (Distribution Control). The user controls supply. Local Mandi Agents blocked local truckers from picking up crates. Produce is trapped.",
    ambinaySynergy:
      "Optimal Ambani synergy: Direct-to-Retail + Build Green-EV Fleet + Digital Credit Lock-in. Bypassing wholesalers to own the distribution road and lock in the customer — mirroring how Dhirubhai bypassed textile wholesalers and opened Vimal showrooms to create a direct distribution moat.",
  },
  3: {
    narrative:
      "Phase 3 — The Expiry Pivot (Escaping Commodities). 2028. A VC Giant enters with ₹500 Crores, building 50 massive cold-storage hubs. They offer to buy physical sheds for ₹2 Crores. The user has 2 years of granular farmer and pricing data.",
    ambinaySynergy:
      "Optimal Ambani synergy: Liquidate to VC + Data & Financing Platform + Infrastructure Pivot. Selling the commodity steel to become the high-margin system — mirroring Dhirubhai's pivot from polyester trader to Reliance refining empire. The sheds are the cardamom. The data platform is the polyester.",
  },
};

export function registerRoutes(httpServer: Server, app: Express) {
  // Set API key endpoint
  app.post("/api/set-key", async (req, res) => {
    const { key } = req.body;
    if (!key || typeof key !== "string" || !key.startsWith("AIza")) {
      return res.status(400).json({ error: "Invalid Gemini API key format. Must start with 'AIza'." });
    }
    try {
      // Quick test call
      const genAI = new GoogleGenerativeAI(key);
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
      await model.generateContent({ contents: [{ role: "user", parts: [{ text: "ping" }] }] });
      runtimeApiKey = key;
      return res.json({ ok: true });
    } catch (err: any) {
      return res.status(401).json({ error: "Key rejected by Gemini API. Check key validity." });
    }
  });

  // Set demo mode (no API key required)
  app.post("/api/set-demo", (_req, res) => {
    demoMode = true;
    res.json({ ok: true, demoMode: true });
  });

  // Check key status
  app.get("/api/key-status", (_req, res) => {
    res.json({ hasKey: !!runtimeApiKey, demoMode });
  });

  // Create new game session
  app.post("/api/session/new", (_req, res) => {
    try {
      const session = storage.createSession();
      res.json(session);
    } catch (err) {
      res.status(500).json({ error: "Failed to create session" });
    }
  });

  // Get session
  app.get("/api/session/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const session = storage.getSession(id);
    if (!session) return res.status(404).json({ error: "Session not found" });
    res.json(session);
  });

  // Evaluate strategy
  app.post("/api/evaluate", async (req, res) => {
    const parsed = evaluateRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid request", details: parsed.error.flatten() });
    }

    const { sessionId, phase, lever1, lever2, lever3 } = parsed.data;
    const session = storage.getSession(sessionId);
    if (!session) return res.status(404).json({ error: "Session not found" });

    const apiKey = runtimeApiKey;
    const ctx = PHASE_CONTEXT[phase];

    // Helper: apply evaluation result to session and respond
    function applyEvaluation(evaluation: any) {
      const newRunway = Math.max(0, session.runway + evaluation.runway_impact);
      const newControl = Math.min(100, Math.max(0, session.control + evaluation.control_impact));
      const newMoat = Math.min(100, Math.max(0, session.moat + evaluation.moat_impact));
      const history = JSON.parse(session.history);
      history.push({ phase, lever1, lever2, lever3, evaluation });

      let newStatus = session.status;
      let newPhase = session.phase;

      if (newRunway === 0) {
        newStatus = "bankrupt";
      } else if (evaluation.passed_phase && phase === 3) {
        newStatus = "complete";
        newPhase = 4;
      } else if (evaluation.passed_phase) {
        newPhase = phase + 1;
      }

      const updated = storage.updateSession(sessionId, {
        runway: newRunway,
        control: newControl,
        moat: newMoat,
        phase: newPhase,
        status: newStatus,
        history: JSON.stringify(history),
      });

      res.json({ evaluation, session: updated, demoMode: !apiKey });
    }

    // --- DEMO MODE: use local pre-scripted evaluator ---
    if (!apiKey) {
      const evaluation = localEvaluate(phase, lever1, lever2, lever3);
      return applyEvaluation(evaluation);
    }

    const systemPrompt = `You are a brutal, elite business strategist evaluating a user's decisions in a 2026 agricultural logistics simulation. 
Evaluate their synergy based on Dhirubhai Ambani's principles (Capital Rotation, Distribution Control, Escaping Commodities).
Return a strict JSON object with this exact schema — no markdown, no code blocks, just raw JSON:
{
  "anti_hint": "A single, sharp sentence holding a mirror to their flaw or success before feedback.",
  "brutal_feedback": "A 3-sentence ruthless breakdown of why their synergy worked or failed.",
  "runway_impact": <integer: negative or positive in Lakhs, range -40 to +20>,
  "control_impact": <integer: percentage change, range -20 to +35>,
  "moat_impact": <integer: percentage change, range -15 to +30>,
  "passed_phase": <boolean: true if their logic aligns with Ambani, false if it's a fatal error>
}`;

    const userPrompt = `${ctx.narrative}

User's chosen strategy:
- Lever 1: ${lever1}
- Lever 2: ${lever2}  
- Lever 3: ${lever3}

${ctx.ambinaySynergy}

Current metrics: Runway ₹${session.runway} Lakhs | Supply Control ${session.control}% | Moat Depth ${session.moat}%

Evaluate ruthlessly. If they chose the Ambani synergy, reward them with strong metric gains and passed_phase: true. If they chose a divergent or opposing combination, punish them with negative runway impact and passed_phase: false. Be specific about which Ambani principle they violated or honored.`;

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

      const result = await model.generateContent({
        systemInstruction: systemPrompt,
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      });

      const rawText = result.response.text().trim();
      // Strip any markdown code fences if present
      const jsonStr = rawText.replace(/^```json?\n?/, "").replace(/\n?```$/, "").trim();
      const evaluation = JSON.parse(jsonStr);
      applyEvaluation(evaluation);
    } catch (err) {
      console.error("Gemini API error:", err);
      res.status(500).json({ error: "AI evaluation failed", details: String(err) });
    }
  });
}
