import { motion } from "framer-motion";
import { useState } from "react";
import { apiRequest } from "@/lib/queryClient";
import { useGameStore } from "../store/gameStore";

export default function IntroScreen() {
  const { setSessionId } = useGameStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleStart() {
    setLoading(true);
    setError(null);
    try {
      const session = await apiRequest("POST", "/api/session/new");
      const data = await session.json();
      setSessionId(data.id);
    } catch (e) {
      setError("Failed to initialize session. Check backend connection.");
      setLoading(false);
    }
  }

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
  };
  const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { type: "spring", damping: 24, stiffness: 200 } },
  };

  return (
    <div
      style={{
        minHeight: "100dvh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        position: "relative",
      }}
    >
      {/* Ambient glow top-left */}
      <div style={{
        position: "fixed", top: 0, left: 0, width: "500px", height: "500px",
        background: "radial-gradient(ellipse at center, rgba(0,207,255,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      {/* Ambient glow bottom-right */}
      <div style={{
        position: "fixed", bottom: 0, right: 0, width: "600px", height: "600px",
        background: "radial-gradient(ellipse at center, rgba(0,210,106,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{ maxWidth: "760px", width: "100%", position: "relative", zIndex: 1 }}
      >
        {/* Logo row */}
        <motion.div variants={item} style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "48px" }}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-label="AgriGrid 2026 Logo">
            <rect x="4" y="24" width="8" height="20" fill="var(--green)" opacity="0.9" rx="1"/>
            <rect x="16" y="14" width="8" height="30" fill="var(--cyan)" opacity="0.8" rx="1"/>
            <rect x="28" y="6" width="8" height="38" fill="var(--green)" opacity="0.7" rx="1"/>
            <rect x="40" y="18" width="8" height="26" fill="var(--amber)" opacity="0.75" rx="1"/>
            {/* connecting line */}
            <path d="M 8 24 L 20 14 L 32 6 L 44 18" stroke="var(--cyan)" strokeWidth="1.5" strokeDasharray="3 3" fill="none" opacity="0.5"/>
          </svg>
          <div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "22px", fontWeight: 700, letterSpacing: "0.08em", color: "var(--text)", lineHeight: 1.1 }}>
              AGRIGRID 2026
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.2em", color: "var(--cyan)", textTransform: "uppercase", lineHeight: 1.4 }}>
              Strategy Matrix
            </div>
          </div>
          <div style={{ marginLeft: "auto" }}>
            <div style={{ padding: "4px 12px", borderRadius: "4px", background: "rgba(0,210,106,0.08)", border: "1px solid rgba(0,210,106,0.25)", fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--green)", letterSpacing: "0.1em" }}>
              VELLORE · 2026
            </div>
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.div variants={item} style={{ marginBottom: "32px" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.2em", color: "var(--text-faint)", textTransform: "uppercase", marginBottom: "16px" }}>
            // THINKING GYM FOR ENTREPRENEURS
          </div>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, lineHeight: 1.15, color: "var(--text)", letterSpacing: "-0.02em", marginBottom: "16px" }}>
            You see a logistics problem.<br />
            <span style={{ color: "var(--cyan)" }}>Dhirubhai saw a monopoly</span>{" "}
            waiting to be built.
          </h1>
          <p style={{ fontSize: "15px", lineHeight: 1.75, color: "var(--text-muted)", maxWidth: "600px" }}>
            April 2026. Vellore. A heatwave crashes tomato prices to ₹3/kg. Farmers dump harvest
            on the highway. You have ₹100 Lakhs and a cold storage facility. Three phases.
            Zero guidance. Play like Dhirubhai — or go bankrupt trying.
          </p>
        </motion.div>

        {/* Three phase cards */}
        <motion.div variants={item} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginBottom: "40px" }}>
          {[
            { phase: "01", name: "THE SACRIFICE", lesson: "Capital Rotation", color: "var(--cyan)", glow: "rgba(0,207,255,0.08)" },
            { phase: "02", name: "THE BLOCKADE", lesson: "Distribution Control", color: "var(--amber)", glow: "rgba(245,166,35,0.08)" },
            { phase: "03", name: "THE EXPIRY PIVOT", lesson: "Escaping Commodities", color: "var(--green)", glow: "rgba(0,210,106,0.08)" },
          ].map((p) => (
            <div
              key={p.phase}
              style={{
                padding: "16px",
                borderRadius: "8px",
                background: p.glow,
                border: `1px solid ${p.color}22`,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "32px", fontWeight: 700, color: p.color, opacity: 0.12, position: "absolute", top: "8px", right: "12px", letterSpacing: "-0.04em", lineHeight: 1 }}>
                {p.phase}
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.12em", color: "var(--text-faint)", textTransform: "uppercase", marginBottom: "6px" }}>
                PHASE {p.phase}
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "12px", fontWeight: 700, color: p.color, letterSpacing: "0.04em", marginBottom: "4px" }}>
                {p.name}
              </div>
              <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                {p.lesson}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Dhirubhai quote */}
        <motion.div
          variants={item}
          style={{
            padding: "20px 24px",
            borderRadius: "8px",
            background: "var(--surface-raised)",
            border: "1px solid var(--border)",
            marginBottom: "36px",
            borderLeft: "3px solid var(--cyan)",
          }}
        >
          <div style={{ fontSize: "13.5px", lineHeight: 1.7, color: "var(--text-muted)", fontStyle: "italic", marginBottom: "8px" }}>
            "Think big, think fast, think ahead. Ideas are no one's monopoly."
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-faint)", letterSpacing: "0.08em" }}>
            — DHIRUBHAI AMBANI · Founder, Reliance Industries
          </div>
        </motion.div>

        {/* Rules */}
        <motion.div variants={item} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "36px" }}>
          {[
            { icon: "01", text: "No multiple choice. You tune levers. You face consequences." },
            { icon: "02", text: "Wrong synergies burn runway. Zero runway = bankrupt." },
            { icon: "03", text: "Ambani logic is counterintuitive. Loss today, monopoly tomorrow." },
            { icon: "04", text: "Three phases. Every decision is irreversible. Think before committing." },
          ].map((r) => (
            <div key={r.icon} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-faint)", letterSpacing: "0.06em", marginTop: "2px", flexShrink: 0 }}>
                {r.icon}.
              </div>
              <div style={{ fontSize: "12px", color: "var(--text-muted)", lineHeight: 1.5 }}>
                {r.text}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div variants={item}>
          {error && (
            <div style={{ padding: "10px 14px", borderRadius: "6px", background: "rgba(255,59,92,0.08)", border: "1px solid rgba(255,59,92,0.25)", color: "var(--red)", fontSize: "12px", marginBottom: "16px", fontFamily: "var(--font-mono)" }}>
              {error}
            </div>
          )}
          <button
            onClick={handleStart}
            disabled={loading}
            className="commit-btn"
            data-testid="button-start-game"
            style={{ fontSize: "14px", padding: "16px 32px" }}
          >
            {loading ? (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                <svg className="spinner" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="6" stroke="var(--border-bright)" strokeWidth="2"/>
                  <path d="M 8 2 A 6 6 0 0 1 14 8" stroke="var(--green)" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                INITIALIZING SESSION...
              </span>
            ) : (
              "ENTER THE STRATEGY MATRIX →"
            )}
          </button>
          <div style={{ marginTop: "12px", fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-faint)", textAlign: "center", letterSpacing: "0.06em" }}>
            POWERED BY GEMINI AI · BASED ON DHIRUBHAI AMBANI'S PRINCIPLES
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
