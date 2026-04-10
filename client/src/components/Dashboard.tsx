import { motion } from "framer-motion";
import TopBar from "./TopBar";
import SituationTerminal from "./SituationTerminal";
import StrategyMatrix from "./StrategyMatrix";
import EvaluationOverlay from "./EvaluationOverlay";
import MetricBar from "./MetricBar";
import { useGameStore } from "../store/gameStore";

export default function Dashboard() {
  const { phase, runway, control, moat, history } = useGameStore();

  const runwayColor = runway < 30 ? "#ff3b5c" : runway < 60 ? "#f5a623" : "#00d26a";
  const runwayGlow = runway < 30 ? "rgba(255,59,92,0.5)" : runway < 60 ? "rgba(245,166,35,0.5)" : "rgba(0,210,106,0.5)";

  return (
    <div style={{ minHeight: "100dvh", display: "flex", flexDirection: "column" }}>
      <TopBar />

      {/* Main content — below fixed topbar */}
      <div style={{ paddingTop: "48px", flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Metrics strip */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, type: "spring", damping: 24 }}
          style={{
            padding: "16px 24px",
            borderBottom: "1px solid var(--border)",
            background: "var(--surface)",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "24px",
          }}
        >
          <MetricBar
            label="RUNWAY"
            value={runway}
            max={100}
            color={runwayColor}
            glowColor={runwayGlow}
            prefix="₹"
            suffix="L"
          />
          <MetricBar
            label="SUPPLY CONTROL"
            value={control}
            max={100}
            color="#00cfff"
            glowColor="rgba(0,207,255,0.6)"
            suffix="%"
          />
          <MetricBar
            label="MOAT DEPTH"
            value={moat}
            max={100}
            color="#f5a623"
            glowColor="rgba(245,166,35,0.6)"
            suffix="%"
          />
        </motion.div>

        {/* Phase progress */}
        <div style={{ padding: "0 24px", background: "var(--surface)", borderBottom: "1px solid var(--border)" }}>
          <div style={{ display: "flex", gap: "0", height: "3px" }}>
            {[1, 2, 3].map((p) => (
              <div
                key={p}
                style={{
                  flex: 1,
                  background: p < phase ? "var(--green)" : p === Math.min(phase, 3) ? "var(--cyan)" : "var(--border-bright)",
                  opacity: p <= Math.min(phase, 3) ? 1 : 0.3,
                  transition: "background 0.5s ease, opacity 0.5s ease",
                  marginRight: p < 3 ? "2px" : "0",
                }}
              />
            ))}
          </div>
        </div>

        {/* Split layout */}
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 0 }}>
          {/* LEFT — Situation Terminal */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, type: "spring", damping: 24, stiffness: 180 }}
            style={{
              borderRight: "1px solid var(--border)",
              background: "var(--surface)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <SituationTerminal phase={Math.min(phase, 3)} />
          </motion.div>

          {/* RIGHT — Strategy Matrix */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, type: "spring", damping: 24, stiffness: 180 }}
            style={{
              background: "var(--surface-2)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <StrategyMatrix />
          </motion.div>
        </div>

        {/* Bottom history strip */}
        {history.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              borderTop: "1px solid var(--border)",
              background: "var(--surface)",
              padding: "10px 24px",
              display: "flex",
              gap: "16px",
              alignItems: "center",
              overflowX: "auto",
            }}
          >
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.12em", color: "var(--text-faint)", textTransform: "uppercase", flexShrink: 0 }}>
              HISTORY
            </div>
            {history.map((h, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "8px",
                  alignItems: "center",
                  padding: "4px 10px",
                  borderRadius: "4px",
                  background: h.evaluation.passed_phase ? "rgba(0,210,106,0.06)" : "rgba(255,59,92,0.06)",
                  border: `1px solid ${h.evaluation.passed_phase ? "rgba(0,210,106,0.2)" : "rgba(255,59,92,0.2)"}`,
                  flexShrink: 0,
                }}
              >
                <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: h.evaluation.passed_phase ? "var(--green)" : "var(--red)", boxShadow: h.evaluation.passed_phase ? "0 0 6px var(--green)" : "0 0 6px var(--red)" }} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: h.evaluation.passed_phase ? "var(--green)" : "var(--red)", letterSpacing: "0.04em" }}>
                  P{h.phase} {h.evaluation.passed_phase ? "PASS" : "FAIL"}
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px", color: "var(--text-faint)" }}>
                  ₹{h.evaluation.runway_impact > 0 ? "+" : ""}{h.evaluation.runway_impact}L
                </span>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Overlay */}
      <EvaluationOverlay />
    </div>
  );
}
