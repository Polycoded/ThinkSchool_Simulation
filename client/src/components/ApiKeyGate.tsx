import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { apiRequest } from "@/lib/queryClient";

interface Props {
  onKeySet: () => void;
}

export default function ApiKeyGate({ onKeySet }: Props) {
  const [key, setKey] = useState("");
  const [testing, setTesting] = useState(false);
  const [enteringDemo, setEnteringDemo] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "ok" | "demo">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!key.trim()) return;
    setTesting(true);
    setError(null);
    try {
      const res = await apiRequest("POST", "/api/set-key", { key: key.trim() });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setStatus("ok");
      setTimeout(onKeySet, 800);
    } catch (err: any) {
      setError(err.message || "Invalid key or network error.");
    } finally {
      setTesting(false);
    }
  }

  async function handleDemoMode() {
    setEnteringDemo(true);
    setError(null);
    try {
      await apiRequest("POST", "/api/set-demo", {});
      setStatus("demo");
      setTimeout(onKeySet, 1000);
    } catch (err: any) {
      setError("Could not enter demo mode. Is the server running?");
      setEnteringDemo(false);
    }
  }

  return (
    <div style={{ minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 24px" }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", damping: 24 }}
        style={{ maxWidth: "520px", width: "100%" }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "40px" }}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect x="2" y="16" width="6" height="14" fill="var(--green)" rx="1"/>
            <rect x="10" y="10" width="6" height="20" fill="var(--cyan)" rx="1"/>
            <rect x="18" y="4" width="6" height="26" fill="var(--green)" opacity="0.7" rx="1"/>
            <rect x="26" y="12" width="6" height="18" fill="var(--amber)" rx="1"/>
          </svg>
          <div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "14px", fontWeight: 700, letterSpacing: "0.1em", color: "var(--text)" }}>AGRIGRID 2026</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", color: "var(--cyan)", letterSpacing: "0.15em" }}>STRATEGY MATRIX</div>
          </div>
        </div>

        <div style={{ marginBottom: "28px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 700, color: "var(--text)", marginBottom: "8px", letterSpacing: "-0.01em" }}>
            Connect AI Evaluator
          </h2>
          <p style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.7 }}>
            This game uses Gemini AI to brutally evaluate your business decisions against Dhirubhai Ambani's principles. Enter your Google Gemini API key, or play in Demo Mode with pre-scripted feedback.
          </p>
        </div>

        <div style={{ padding: "16px", borderRadius: "8px", background: "var(--surface-raised)", border: "1px solid var(--border)", marginBottom: "24px" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.1em", color: "var(--text-faint)", textTransform: "uppercase", marginBottom: "8px" }}>
            HOW TO GET A FREE KEY
          </div>
          {[
            "Go to aistudio.google.com",
            "Sign in with your Google account",
            "Click 'Get API Key' → 'Create API key'",
            "Copy the key (starts with AIza...)",
          ].map((step, i) => (
            <div key={i} style={{ display: "flex", gap: "8px", alignItems: "flex-start", marginBottom: "6px" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px", color: "var(--cyan)", minWidth: "12px", marginTop: "2px" }}>{i + 1}.</span>
              <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>{step}</span>
            </div>
          ))}
          <a
            href="https://aistudio.google.com/app/apikey"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-block", marginTop: "8px", fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--cyan)", textDecoration: "none", letterSpacing: "0.04em", borderBottom: "1px solid rgba(0,207,255,0.3)" }}
          >
            aistudio.google.com →
          </a>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "16px" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.12em", color: "var(--text-faint)", textTransform: "uppercase", marginBottom: "8px" }}>
              GEMINI API KEY
            </div>
            <input
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="AIza..."
              data-testid="input-api-key"
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: "6px",
                background: "var(--surface-raised)",
                border: `1px solid ${error ? "rgba(255,59,92,0.4)" : status === "ok" ? "rgba(0,210,106,0.4)" : "var(--border-bright)"}`,
                color: "var(--text)",
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                outline: "none",
                transition: "border-color 180ms ease",
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = "var(--cyan)"; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = error ? "rgba(255,59,92,0.4)" : "var(--border-bright)"; }}
              autoFocus
            />
          </div>

          {error && (
            <div style={{ padding: "10px 14px", borderRadius: "6px", background: "rgba(255,59,92,0.08)", border: "1px solid rgba(255,59,92,0.25)", color: "var(--red)", fontSize: "11px", marginBottom: "16px", fontFamily: "var(--font-mono)" }}>
              {error}
            </div>
          )}

          <AnimatePresence mode="wait">
            {status === "ok" && (
              <motion.div
                key="ok"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ padding: "10px 14px", borderRadius: "6px", background: "rgba(0,210,106,0.08)", border: "1px solid rgba(0,210,106,0.25)", color: "var(--green)", fontSize: "11px", marginBottom: "16px", fontFamily: "var(--font-mono)" }}
              >
                KEY VERIFIED — INITIALIZING MATRIX...
              </motion.div>
            )}
            {status === "demo" && (
              <motion.div
                key="demo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ padding: "10px 14px", borderRadius: "6px", background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.3)", color: "var(--amber)", fontSize: "11px", marginBottom: "16px", fontFamily: "var(--font-mono)" }}
              >
                DEMO MODE ACTIVATED — LOADING MATRIX...
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={!key.trim() || testing || status === "ok" || status === "demo" || enteringDemo}
            className="commit-btn"
            data-testid="button-set-key"
          >
            {testing ? (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                <svg className="spinner" width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="5" stroke="var(--border-bright)" strokeWidth="2"/>
                  <path d="M 7 2 A 5 5 0 0 1 12 7" stroke="var(--green)" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                VERIFYING KEY...
              </span>
            ) : status === "ok" ? (
              "KEY SET — LOADING..."
            ) : (
              "SET KEY & ENTER MATRIX →"
            )}
          </button>
        </form>

        {/* Divider */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "20px 0" }}>
          <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px", color: "var(--text-faint)", letterSpacing: "0.12em" }}>OR</span>
          <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
        </div>

        {/* Demo Mode button */}
        <button
          type="button"
          onClick={handleDemoMode}
          disabled={enteringDemo || status === "ok" || status === "demo"}
          data-testid="button-demo-mode"
          style={{
            width: "100%",
            padding: "12px 16px",
            borderRadius: "6px",
            background: "transparent",
            border: "1px solid rgba(245,166,35,0.35)",
            color: enteringDemo || status === "demo" ? "var(--amber)" : "var(--text-muted)",
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            letterSpacing: "0.08em",
            cursor: enteringDemo || status === "ok" || status === "demo" ? "not-allowed" : "pointer",
            transition: "all 180ms ease",
            textAlign: "center",
            lineHeight: 1.5,
          }}
          onMouseEnter={(e) => { if (status === "idle" && !enteringDemo) e.currentTarget.style.borderColor = "rgba(245,166,35,0.7)"; e.currentTarget.style.color = "var(--amber)"; }}
          onMouseLeave={(e) => { if (status === "idle" && !enteringDemo) e.currentTarget.style.borderColor = "rgba(245,166,35,0.35)"; e.currentTarget.style.color = "var(--text-muted)"; }}
        >
          {enteringDemo ? (
            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
              <svg className="spinner" width="12" height="12" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="5" stroke="rgba(245,166,35,0.3)" strokeWidth="2"/>
                <path d="M 7 2 A 5 5 0 0 1 12 7" stroke="var(--amber)" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              ACTIVATING DEMO MODE...
            </span>
          ) : (
            <span>
              PLAY IN DEMO MODE — NO API KEY NEEDED
              <br/>
              <span style={{ fontSize: "9px", opacity: 0.6 }}>Pre-scripted evaluations · All 3 phases fully playable</span>
            </span>
          )}
        </button>

        <div style={{ marginTop: "16px", fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text-faint)", textAlign: "center", letterSpacing: "0.06em", lineHeight: 1.6 }}>
          KEY IS STORED ONLY IN SERVER MEMORY · NOT PERSISTED TO DISK
        </div>
      </motion.div>
    </div>
  );
}
