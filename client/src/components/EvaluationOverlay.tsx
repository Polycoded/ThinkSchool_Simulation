import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "../store/gameStore";
import { useEffect } from "react";

export default function EvaluationOverlay() {
  const { phaseStatus, evalStep, currentResult, proceedToNextPhase, status, setEvalStep } = useGameStore();

  const isOpen = phaseStatus === "evaluating" || phaseStatus === "result" || phaseStatus === "bankrupt" || phaseStatus === "complete";

  // Auto-advance from spinner → antihint → feedback
  useEffect(() => {
    if (phaseStatus === "result" && evalStep === "spinner") {
      const t1 = setTimeout(() => setEvalStep("antihint"), 500);
      return () => clearTimeout(t1);
    }
    if (phaseStatus === "result" && evalStep === "antihint") {
      const t2 = setTimeout(() => setEvalStep("feedback"), 2800);
      return () => clearTimeout(t2);
    }
  }, [phaseStatus, evalStep]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(4, 7, 12, 0.92)",
            backdropFilter: "blur(16px)",
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="glass"
            style={{
              width: "100%",
              maxWidth: "640px",
              borderRadius: "12px",
              padding: "40px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Ambient line */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: "linear-gradient(90deg, transparent, var(--cyan), transparent)", opacity: 0.6 }} />

            {/* SPINNER STATE */}
            {(phaseStatus === "evaluating" || (phaseStatus === "result" && evalStep === "spinner")) && (
              <SpinnerScreen />
            )}

            {/* ANTI-HINT STATE */}
            {phaseStatus === "result" && evalStep === "antihint" && currentResult && (
              <AntiHintScreen antiHint={currentResult.evaluation.anti_hint} passed={currentResult.evaluation.passed_phase} />
            )}

            {/* FEEDBACK STATE */}
            {phaseStatus === "result" && evalStep === "feedback" && currentResult && (
              <FeedbackScreen result={currentResult} onProceed={proceedToNextPhase} />
            )}

            {/* BANKRUPT STATE */}
            {phaseStatus === "bankrupt" && currentResult && (
              <BankruptScreen result={currentResult} />
            )}

            {/* COMPLETE STATE */}
            {phaseStatus === "complete" && (
              <CompleteScreen />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SpinnerScreen() {
  return (
    <div style={{ textAlign: "center", padding: "20px 0" }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "24px" }}>
        <svg className="spinner" width="40" height="40" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="16" stroke="var(--border-bright)" strokeWidth="3"/>
          <path d="M 20 4 A 16 16 0 0 1 36 20" stroke="var(--cyan)" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: "0.1em", color: "var(--text-faint)", textTransform: "uppercase" }}>
        CONNECTING TO MARKET SIMULATION
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: "4px", marginTop: "16px" }}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
          <motion.div
            key={i}
            style={{ width: "3px", height: "12px", background: "var(--cyan)", borderRadius: "2px", opacity: 0.3 }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1, delay: i * 0.12, repeat: Infinity }}
          />
        ))}
      </div>
    </div>
  );
}

function AntiHintScreen({ antiHint, passed }: { antiHint: string; passed: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{ textAlign: "center" }}
    >
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text-faint)", marginBottom: "20px" }}>
        SYSTEM ANALYSIS
      </div>

      <div
        style={{
          fontSize: "14px",
          lineHeight: 1.7,
          color: passed ? "var(--green)" : "var(--red)",
          fontStyle: "italic",
          padding: "20px",
          borderRadius: "8px",
          background: passed ? "var(--green-glow)" : "var(--red-glow)",
          border: `1px solid ${passed ? "rgba(0,210,106,0.25)" : "rgba(255,59,92,0.25)"}`,
          textShadow: passed ? "0 0 16px rgba(0,210,106,0.4)" : "0 0 16px rgba(255,59,92,0.4)",
          marginBottom: "24px",
        }}
      >
        "{antiHint}"
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: "4px", marginTop: "8px" }}>
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--text-faint)" }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 0.8, delay: i * 0.25, repeat: Infinity }}
          />
        ))}
      </div>
    </motion.div>
  );
}

function FeedbackScreen({ result, onProceed }: { result: any; onProceed: () => void }) {
  const { evaluation } = result;
  const passed = evaluation.passed_phase;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Verdict badge */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
        <div
          style={{
            padding: "6px 16px",
            borderRadius: "4px",
            background: passed ? "rgba(0,210,106,0.1)" : "rgba(255,59,92,0.1)",
            border: `1px solid ${passed ? "var(--green)" : "var(--red)"}`,
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.12em",
            color: passed ? "var(--green)" : "var(--red)",
            textShadow: passed ? "0 0 10px rgba(0,210,106,0.5)" : "0 0 10px rgba(255,59,92,0.5)",
          }}
        >
          {passed ? "STRATEGY ALIGNED" : "FATAL ERROR"}
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-faint)", letterSpacing: "0.06em" }}>
          PHASE {result.phase} EVALUATION
        </div>
      </div>

      {/* Brutal feedback */}
      <div
        style={{
          fontSize: "13.5px",
          lineHeight: 1.75,
          color: "var(--text)",
          marginBottom: "28px",
          paddingBottom: "24px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        {evaluation.brutal_feedback}
      </div>

      {/* Impact metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginBottom: "28px" }}>
        <ImpactChip label="RUNWAY" value={evaluation.runway_impact} prefix="₹" suffix="L" />
        <ImpactChip label="CONTROL" value={evaluation.control_impact} suffix="%" />
        <ImpactChip label="MOAT" value={evaluation.moat_impact} suffix="%" />
      </div>

      {/* Proceed */}
      <button
        onClick={onProceed}
        className="commit-btn"
        style={{
          background: passed
            ? "linear-gradient(135deg, rgba(0,210,106,0.15), rgba(0,207,255,0.08))"
            : "linear-gradient(135deg, rgba(255,59,92,0.1), rgba(245,166,35,0.05))",
          borderColor: passed ? "var(--green)" : "var(--amber)",
          color: passed ? "var(--green)" : "var(--amber)",
        }}
      >
        {passed ? "PROCEED TO NEXT PHASE →" : "RETRY PHASE →"}
      </button>
    </motion.div>
  );
}

function ImpactChip({ label, value, prefix = "", suffix = "" }: { label: string; value: number; prefix?: string; suffix?: string }) {
  const isPositive = value >= 0;
  return (
    <div
      style={{
        padding: "12px",
        borderRadius: "6px",
        background: isPositive ? "rgba(0,210,106,0.06)" : "rgba(255,59,92,0.06)",
        border: `1px solid ${isPositive ? "rgba(0,210,106,0.2)" : "rgba(255,59,92,0.2)"}`,
        textAlign: "center",
      }}
    >
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.1em", color: "var(--text-faint)", textTransform: "uppercase", marginBottom: "6px" }}>
        {label}
      </div>
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "18px",
          fontWeight: 700,
          color: isPositive ? "var(--green)" : "var(--red)",
          textShadow: isPositive ? "0 0 12px rgba(0,210,106,0.5)" : "0 0 12px rgba(255,59,92,0.5)",
        }}
      >
        {isPositive ? "+" : ""}{prefix}{value}{suffix}
      </div>
    </div>
  );
}

function BankruptScreen({ result }: { result: any }) {
  const { resetGame } = useGameStore();
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{ textAlign: "center" }}
    >
      <div style={{ marginBottom: "24px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.15em", color: "var(--red)", textTransform: "uppercase", marginBottom: "8px" }}>
          SYSTEM FAILURE
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "48px",
            fontWeight: 700,
            color: "var(--red)",
            textShadow: "0 0 40px rgba(255,59,92,0.6)",
            letterSpacing: "0.04em",
          }}
        >
          BANKRUPT
        </div>
      </div>

      <div style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.7, marginBottom: "28px", padding: "0 12px" }}>
        {result.evaluation.brutal_feedback}
      </div>

      <div style={{ padding: "16px", borderRadius: "8px", background: "rgba(255,59,92,0.06)", border: "1px solid rgba(255,59,92,0.2)", marginBottom: "24px", fontSize: "12px", color: "var(--text-faint)", fontStyle: "italic" }}>
        "Every Dhirubhai moment of sacrifice was deliberate. Yours was panic."
      </div>

      <button onClick={resetGame} className="commit-btn" style={{ borderColor: "var(--red)", color: "var(--red)", background: "rgba(255,59,92,0.06)" }}>
        START OVER →
      </button>
    </motion.div>
  );
}

function CompleteScreen() {
  const { resetGame } = useGameStore();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.15em", color: "var(--green)", textTransform: "uppercase", marginBottom: "12px" }}>
          MATRIX CLEARED
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "28px",
            fontWeight: 700,
            color: "var(--green)",
            textShadow: "0 0 30px rgba(0,210,106,0.6)",
            letterSpacing: "0.04em",
            marginBottom: "8px",
          }}
        >
          WALL-BREAKER
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.06em" }}>
          YOU MASTERED THE MARKET
        </div>
      </div>

      <div style={{ fontSize: "13.5px", lineHeight: 1.75, color: "var(--text)", marginBottom: "28px", paddingBottom: "24px", borderBottom: "1px solid var(--border)" }}>
        You mastered the market. But what happens when the obstacle isn't a competitor, but the Government? Watch how Rajeev Samant applied this exact mindset to break India's impossible liquor laws and build Sula Vineyards.
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "24px" }}>
        <a
          href="https://www.youtube.com/watch?v=n60GZmfFde8"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "12px 16px",
            borderRadius: "6px",
            background: "rgba(255,0,0,0.06)",
            border: "1px solid rgba(255,0,0,0.2)",
            color: "var(--red)",
            textDecoration: "none",
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            letterSpacing: "0.04em",
            transition: "all 180ms ease",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--red)"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.27 8.27 0 0 0 4.84 1.54V6.79a4.85 4.85 0 0 1-1.07-.1z"/></svg>
          Watch in English — Sula Vineyards Breakout
        </a>
        <a
          href="https://www.youtube.com/watch?v=r8-s2GxO--o"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "12px 16px",
            borderRadius: "6px",
            background: "rgba(245,166,35,0.06)",
            border: "1px solid rgba(245,166,35,0.2)",
            color: "var(--amber)",
            textDecoration: "none",
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            letterSpacing: "0.04em",
            transition: "all 180ms ease",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--amber)"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.27 8.27 0 0 0 4.84 1.54V6.79a4.85 4.85 0 0 1-1.07-.1z"/></svg>
          हिंदी में देखें — Sula Vineyards Breakout
        </a>
      </div>

      <button onClick={resetGame} className="commit-btn">
        PLAY AGAIN →
      </button>
    </motion.div>
  );
}
