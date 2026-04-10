import { useGameStore } from "../store/gameStore";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const PHASE_NAMES: Record<number, string> = {
  1: "THE SACRIFICE",
  2: "THE BLOCKADE",
  3: "THE EXPIRY PIVOT",
  4: "EPILOGUE",
};

function AnimatedNumber({ value, prefix = "", suffix = "", decimals = 0 }: { value: number; prefix?: string; suffix?: string; decimals?: number }) {
  const [display, setDisplay] = useState(value);
  const [key, setKey] = useState(0);

  useEffect(() => {
    setKey(k => k + 1);
    const start = display;
    const end = value;
    const dur = 700;
    const startTime = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(1, elapsed / dur);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(parseFloat((start + (end - start) * eased).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(tick);
      else setDisplay(end);
    };
    requestAnimationFrame(tick);
  }, [value]);

  return (
    <motion.span
      key={key}
      initial={{ color: "var(--text)" }}
      animate={{ color: "var(--text)" }}
    >
      {prefix}{typeof display === 'number' ? display.toFixed(decimals) : display}{suffix}
    </motion.span>
  );
}

export default function TopBar() {
  const { phase, runway, control, moat } = useGameStore();
  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
  const [time, setTime] = useState(timeStr);

  useEffect(() => {
    const iv = setInterval(() => {
      setTime(new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }));
    }, 1000);
    return () => clearInterval(iv);
  }, []);

  const phaseName = PHASE_NAMES[phase] || "COMPLETE";
  const runwayColor = runway < 30 ? "var(--red)" : runway < 60 ? "var(--amber)" : "var(--green)";

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: "rgba(8, 12, 16, 0.95)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", height: "48px" }}>
        {/* Logo + Phase */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {/* SVG Logo */}
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-label="AgriGrid 2026">
            <rect x="2" y="14" width="5" height="12" fill="var(--green)" opacity="0.9"/>
            <rect x="9" y="8" width="5" height="18" fill="var(--cyan)" opacity="0.8"/>
            <rect x="16" y="4" width="5" height="22" fill="var(--green)" opacity="0.7"/>
            <rect x="23" y="10" width="5" height="16" fill="var(--amber)" opacity="0.75"/>
            <line x1="2" y1="14" x2="4.5" y2="14" stroke="var(--green)" strokeWidth="1.5"/>
            <line x1="9" y1="8" x2="11.5" y2="8" stroke="var(--cyan)" strokeWidth="1.5"/>
            <line x1="16" y1="4" x2="18.5" y2="4" stroke="var(--green)" strokeWidth="1.5"/>
          </svg>

          <div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", color: "var(--text)", lineHeight: 1.2 }}>
              AGRIGRID 2026
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.08em", color: "var(--text-faint)", lineHeight: 1.2 }}>
              STRATEGY MATRIX
            </div>
          </div>

          <div style={{ width: "1px", height: "24px", background: "var(--border)" }} />

          <div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.1em", color: "var(--text-faint)", textTransform: "uppercase" }}>
              PHASE {Math.min(phase, 3)}/3
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", fontWeight: 600, letterSpacing: "0.06em", color: "var(--cyan)" }}>
              {phaseName}
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <MetricChip
            label="RUNWAY"
            value={<span style={{ color: runwayColor, fontWeight: 700 }}>₹<AnimatedNumber value={runway} />L</span>}
          />
          <div style={{ width: "1px", height: "20px", background: "var(--border)" }} />
          <MetricChip
            label="CONTROL"
            value={<span style={{ color: "var(--cyan)", fontWeight: 700 }}><AnimatedNumber value={control} />%</span>}
          />
          <div style={{ width: "1px", height: "20px", background: "var(--border)" }} />
          <MetricChip
            label="MOAT"
            value={<span style={{ color: "var(--amber)", fontWeight: 700 }}><AnimatedNumber value={moat} />%</span>}
          />
          <div style={{ width: "1px", height: "20px", background: "var(--border)" }} />
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-faint)", letterSpacing: "0.05em" }}>
            {time} IST
          </div>
        </div>
      </div>
    </header>
  );
}

function MetricChip({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div style={{ textAlign: "right" }}>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.1em", color: "var(--text-faint)", textTransform: "uppercase", marginBottom: "1px" }}>
        {label}
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "13px", letterSpacing: "0.04em" }}>
        {value}
      </div>
    </div>
  );
}
