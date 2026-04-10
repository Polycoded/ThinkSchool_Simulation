import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useGameStore } from "../store/gameStore";
import { apiRequest } from "@/lib/queryClient";

interface LeverConfig {
  id: "lever1" | "lever2" | "lever3";
  label: string;
  description: string;
  options: { value: string; label: string; risk: "low" | "med" | "high" }[];
}

const PHASE_LEVERS: Record<number, { title: string; subtitle: string; levers: LeverConfig[] }> = {
  1: {
    title: "CONFIGURE PHASE 1 STRATEGY",
    subtitle: "Set your three levers. All choices are irreversible.",
    levers: [
      {
        id: "lever1",
        label: "PRICING STRATEGY",
        description: "What you charge farmers to store their produce.",
        options: [
          { value: "Premium (₹15/kg)", label: "Premium (₹15/kg)", risk: "low" },
          { value: "Market (₹8/kg)", label: "Market (₹8/kg)", risk: "med" },
          { value: "Loss-Leader (₹0/kg)", label: "Loss-Leader (₹0/kg)", risk: "high" },
        ],
      },
      {
        id: "lever2",
        label: "TARGET AUDIENCE",
        description: "Who you onboard first determines your leverage.",
        options: [
          { value: "Mandi Agents", label: "Mandi Agents", risk: "low" },
          { value: "Individual Farmers", label: "Individual Farmers", risk: "med" },
          { value: "Corporate Buyers", label: "Corporate Buyers", risk: "high" },
        ],
      },
      {
        id: "lever3",
        label: "CAPITAL PRIORITY",
        description: "How you deploy your ₹100L seed capital.",
        options: [
          { value: "Preserve Cash", label: "Preserve Cash", risk: "low" },
          { value: "Build More Sheds", label: "Build More Sheds", risk: "med" },
          { value: "Subsidize Contracts", label: "Subsidize Contracts", risk: "high" },
        ],
      },
    ],
  },
  2: {
    title: "CONFIGURE PHASE 2 STRATEGY",
    subtitle: "Your produce is trapped. Choose your escape vector.",
    levers: [
      {
        id: "lever1",
        label: "SALES CHANNEL",
        description: "How you route your trapped produce to buyers.",
        options: [
          { value: "Wholesale Mandi", label: "Wholesale Mandi", risk: "low" },
          { value: "Direct-to-Retail", label: "Direct-to-Retail", risk: "high" },
          { value: "Wait it Out", label: "Wait it Out", risk: "med" },
        ],
      },
      {
        id: "lever2",
        label: "LOGISTICS ACTION",
        description: "How you physically move produce to market.",
        options: [
          { value: "Beg Mandi Trucks", label: "Beg Mandi Trucks", risk: "low" },
          { value: "Build Green-EV Fleet", label: "Build Green-EV Fleet", risk: "high" },
          { value: "Subsidize Buyer Transport", label: "Subsidize Buyer Transport", risk: "med" },
        ],
      },
      {
        id: "lever3",
        label: "RETENTION STRATEGY",
        description: "How you lock in farmers and buyers long-term.",
        options: [
          { value: "Pay Premium", label: "Pay Premium", risk: "low" },
          { value: "Digital Credit Lock-in", label: "Digital Credit Lock-in", risk: "high" },
          { value: "Emotional Appeal", label: "Emotional Appeal", risk: "med" },
        ],
      },
    ],
  },
  3: {
    title: "CONFIGURE PHASE 3 STRATEGY",
    subtitle: "AgroVault enters. What are you, really?",
    levers: [
      {
        id: "lever1",
        label: "PHYSICAL ASSETS",
        description: "What you do with your sheds and trucks.",
        options: [
          { value: "Expand Sheds", label: "Expand Sheds", risk: "high" },
          { value: "Maintain Assets", label: "Maintain Assets", risk: "low" },
          { value: "Liquidate to VC", label: "Liquidate to VC", risk: "med" },
        ],
      },
      {
        id: "lever2",
        label: "CORE OFFERING",
        description: "What you actually sell going forward.",
        options: [
          { value: "Storage Space", label: "Storage Space", risk: "low" },
          { value: "Transport Hub", label: "Transport Hub", risk: "med" },
          { value: "Data & Financing Platform", label: "Data & Financing Platform", risk: "high" },
        ],
      },
      {
        id: "lever3",
        label: "COMPETITIVE STANCE",
        description: "How you position against a ₹500 Cr giant.",
        options: [
          { value: "Price War", label: "Price War", risk: "high" },
          { value: "Niche Focus", label: "Niche Focus", risk: "med" },
          { value: "Infrastructure Pivot", label: "Infrastructure Pivot", risk: "low" },
        ],
      },
    ],
  },
};

const RISK_COLORS: Record<string, string> = {
  low: "var(--text-faint)",
  med: "var(--amber)",
  high: "var(--red)",
};

const RISK_LABELS: Record<string, string> = {
  low: "SAFE",
  med: "RISKY",
  high: "EXTREME",
};

export default function StrategyMatrix() {
  const { phase, sessionId, selectedLevers, setLever, startEvaluation, applyResult, setEvalStep, phaseStatus } = useGameStore();
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const config = PHASE_LEVERS[Math.min(phase, 3)] || PHASE_LEVERS[3];
  const allSelected = selectedLevers.lever1 && selectedLevers.lever2 && selectedLevers.lever3;
  const isDisabled = !allSelected || submitting || phaseStatus === "evaluating";

  async function handleCommit() {
    if (!allSelected || !sessionId) return;
    setApiError(null);
    setSubmitting(true);
    startEvaluation();

    // Simulate spinner time before calling API
    await new Promise((r) => setTimeout(r, 1200));

    try {
      const res = await apiRequest("POST", "/api/evaluate", {
        sessionId,
        phase: Math.min(phase, 3),
        lever1: selectedLevers.lever1,
        lever2: selectedLevers.lever2,
        lever3: selectedLevers.lever3,
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Evaluation failed");
      }

      const result = {
        phase: Math.min(phase, 3),
        lever1: selectedLevers.lever1,
        lever2: selectedLevers.lever2,
        lever3: selectedLevers.lever3,
        evaluation: data.evaluation,
      };

      // Set to result state (overlay handles spinner → antihint → feedback sequence)
      setEvalStep("spinner");
      applyResult(result, {
        runway: data.session.runway,
        control: data.session.control,
        moat: data.session.moat,
        phase: data.session.phase,
        status: data.session.status,
      });
    } catch (err: any) {
      setApiError(err.message || "Network error. Check GEMINI_API_KEY.");
      // Reset to idle on error
      useGameStore.getState().proceedToNextPhase();
    } finally {
      setSubmitting(false);
    }
  }

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
  };
  const item = {
    hidden: { opacity: 0, x: 16 },
    show: { opacity: 1, x: 0, transition: { type: "spring", damping: 22, stiffness: 200 } },
  };

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <div style={{
        padding: "14px 20px",
        borderBottom: "1px solid var(--border)",
        display: "flex", alignItems: "center", gap: "12px",
        background: "var(--surface)", flexShrink: 0,
      }}>
        <div style={{ display: "flex", gap: "6px" }}>
          <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--border-bright)" }} />
          <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--border-bright)" }} />
          <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--green)", opacity: 0.8 }} />
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-faint)", letterSpacing: "0.06em" }}>
          strategy_matrix.config
        </div>
        <div style={{ marginLeft: "auto" }}>
          <div style={{ padding: "2px 8px", borderRadius: "3px", background: "rgba(0,210,106,0.06)", border: "1px solid rgba(0,210,106,0.2)", fontFamily: "var(--font-mono)", fontSize: "9px", color: "var(--green)", letterSpacing: "0.1em" }}>
            {allSelected ? "READY TO COMMIT" : `${[selectedLevers.lever1, selectedLevers.lever2, selectedLevers.lever3].filter(Boolean).length}/3 LEVERS SET`}
          </div>
        </div>
      </div>

      {/* Scrollable form */}
      <div style={{ flex: 1, overflowY: "auto", padding: "24px 20px" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={phase}
            variants={stagger}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, x: 20 }}
          >
            <motion.div variants={item} style={{ marginBottom: "24px" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.15em", color: "var(--text-faint)", textTransform: "uppercase", marginBottom: "6px" }}>
                {config.title}
              </div>
              <div style={{ fontSize: "12.5px", color: "var(--text-muted)", lineHeight: 1.5 }}>
                {config.subtitle}
              </div>
            </motion.div>

            {/* Levers */}
            {config.levers.map((lever, li) => (
              <motion.div key={lever.id} variants={item} style={{ marginBottom: "20px" }}>
                {/* Lever label */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.12em", color: "var(--cyan)", textTransform: "uppercase", marginBottom: "3px" }}>
                      LEVER {li + 1} — {lever.label}
                    </div>
                    <div style={{ fontSize: "11px", color: "var(--text-faint)" }}>
                      {lever.description}
                    </div>
                  </div>
                  {selectedLevers[lever.id] && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      style={{
                        width: "18px", height: "18px", borderRadius: "50%",
                        background: "rgba(0,210,106,0.15)", border: "1px solid var(--green)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5L4.5 7.5L8 3" stroke="var(--green)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </motion.div>
                  )}
                </div>

                {/* Options */}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  {lever.options.map((opt) => {
                    const isSelected = selectedLevers[lever.id] === opt.value;
                    return (
                      <button
                        key={opt.value}
                        className={`lever-option ${isSelected ? "selected" : ""}`}
                        onClick={() => setLever(lever.id, opt.value)}
                        data-testid={`lever-${lever.id}-${opt.value.replace(/\s+/g, "-").toLowerCase()}`}
                        disabled={phaseStatus === "evaluating"}
                      >
                        <div className="lever-dot" />
                        <span style={{ flex: 1 }}>{opt.label}</span>
                        <span style={{
                          fontFamily: "var(--font-mono)", fontSize: "9px",
                          letterSpacing: "0.1em", textTransform: "uppercase",
                          color: isSelected ? RISK_COLORS[opt.risk] : "var(--text-faint)",
                          transition: "color 180ms ease",
                        }}>
                          {RISK_LABELS[opt.risk]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ))}

            {/* Synergy preview — shows when all 3 selected */}
            <AnimatePresence>
              {allSelected && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  style={{ overflow: "hidden", marginBottom: "20px" }}
                >
                  <div style={{
                    padding: "14px 16px",
                    borderRadius: "6px",
                    background: "rgba(0,207,255,0.05)",
                    border: "1px solid rgba(0,207,255,0.15)",
                  }}>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.12em", color: "var(--cyan)", textTransform: "uppercase", marginBottom: "8px" }}>
                      STRATEGY LOADED
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                      {[selectedLevers.lever1, selectedLevers.lever2, selectedLevers.lever3].map((val, i) => (
                        <div key={i} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                          <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px", color: "var(--text-faint)", minWidth: "14px" }}>
                            L{i + 1}
                          </span>
                          <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text)", letterSpacing: "0.04em" }}>
                            {val}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error */}
            {apiError && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ padding: "10px 14px", borderRadius: "6px", background: "rgba(255,59,92,0.08)", border: "1px solid rgba(255,59,92,0.25)", color: "var(--red)", fontSize: "11px", marginBottom: "16px", fontFamily: "var(--font-mono)" }}
              >
                {apiError}
              </motion.div>
            )}

            {/* Commit button */}
            <motion.div variants={item}>
              <button
                onClick={handleCommit}
                disabled={!!isDisabled}
                className="commit-btn"
                data-testid="button-commit-strategy"
                style={{ opacity: allSelected ? 1 : 0.5 }}
              >
                {submitting ? (
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                    <svg className="spinner" width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <circle cx="7" cy="7" r="5" stroke="var(--border-bright)" strokeWidth="2"/>
                      <path d="M 7 2 A 5 5 0 0 1 12 7" stroke="var(--green)" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    TRANSMITTING TO MARKET...
                  </span>
                ) : (
                  "COMMIT STRATEGY"
                )}
              </button>

              <div style={{ marginTop: "10px", fontFamily: "var(--font-mono)", fontSize: "9px", color: "var(--text-faint)", textAlign: "center", letterSpacing: "0.08em" }}>
                {allSelected ? "THIS DECISION IS IRREVERSIBLE" : "SELECT ALL THREE LEVERS TO PROCEED"}
              </div>
            </motion.div>

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
