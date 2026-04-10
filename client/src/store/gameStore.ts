import { create } from "zustand";

export type PhaseStatus = "idle" | "evaluating" | "result" | "bankrupt" | "complete";
export type GamePhase = 1 | 2 | 3 | 4;

export interface PhaseResult {
  phase: number;
  lever1: string;
  lever2: string;
  lever3: string;
  evaluation: {
    anti_hint: string;
    brutal_feedback: string;
    runway_impact: number;
    control_impact: number;
    moat_impact: number;
    passed_phase: boolean;
  };
}

export interface GameState {
  sessionId: number | null;
  phase: GamePhase;
  runway: number;
  control: number;
  moat: number;
  status: "active" | "bankrupt" | "complete";
  phaseStatus: PhaseStatus;
  selectedLevers: { lever1: string; lever2: string; lever3: string };
  currentResult: PhaseResult | null;
  history: PhaseResult[];
  evalStep: "spinner" | "antihint" | "feedback"; // sub-states during evaluation

  // Actions
  setSessionId: (id: number) => void;
  setLever: (lever: "lever1" | "lever2" | "lever3", value: string) => void;
  startEvaluation: () => void;
  setEvalStep: (step: "spinner" | "antihint" | "feedback") => void;
  applyResult: (result: PhaseResult, newMetrics: { runway: number; control: number; moat: number; phase: GamePhase; status: "active" | "bankrupt" | "complete" }) => void;
  proceedToNextPhase: () => void;
  resetGame: () => void;
}

const DEFAULT_LEVERS = { lever1: "", lever2: "", lever3: "" };

export const useGameStore = create<GameState>((set) => ({
  sessionId: null,
  phase: 1,
  runway: 100,
  control: 0,
  moat: 0,
  status: "active",
  phaseStatus: "idle",
  selectedLevers: DEFAULT_LEVERS,
  currentResult: null,
  history: [],
  evalStep: "spinner",

  setSessionId: (id) => set({ sessionId: id }),

  setLever: (lever, value) =>
    set((s) => ({ selectedLevers: { ...s.selectedLevers, [lever]: value } })),

  startEvaluation: () =>
    set({ phaseStatus: "evaluating", evalStep: "spinner" }),

  setEvalStep: (step) => set({ evalStep: step }),

  applyResult: (result, newMetrics) =>
    set((s) => ({
      currentResult: result,
      runway: newMetrics.runway,
      control: newMetrics.control,
      moat: newMetrics.moat,
      status: newMetrics.status,
      phase: newMetrics.phase,
      history: [...s.history, result],
      phaseStatus: newMetrics.status === "bankrupt" ? "bankrupt" : newMetrics.status === "complete" ? "complete" : "result",
    })),

  proceedToNextPhase: () =>
    set({ phaseStatus: "idle", currentResult: null, selectedLevers: DEFAULT_LEVERS }),

  resetGame: () =>
    set({
      sessionId: null,
      phase: 1,
      runway: 100,
      control: 0,
      moat: 0,
      status: "active",
      phaseStatus: "idle",
      selectedLevers: DEFAULT_LEVERS,
      currentResult: null,
      history: [],
      evalStep: "spinner",
    }),
}));
