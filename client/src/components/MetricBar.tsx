import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface MetricBarProps {
  label: string;
  value: number;
  max: number;
  color: string;
  glowColor: string;
  prefix?: string;
  suffix?: string;
  flash?: "green" | "red" | null;
}

export default function MetricBar({ label, value, max, color, glowColor, prefix = "", suffix = "", flash }: MetricBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const [displayVal, setDisplayVal] = useState(value);
  const [flashClass, setFlashClass] = useState("");
  const prevVal = useRef(value);

  useEffect(() => {
    if (value !== prevVal.current) {
      const going = value > prevVal.current ? "green" : "red";
      setFlashClass(going === "green" ? "flash-green" : "flash-red");
      const start = prevVal.current;
      const end = value;
      const dur = 800;
      const startTime = Date.now();
      const tick = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(1, elapsed / dur);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayVal(Math.round(start + (end - start) * eased));
        if (progress < 1) requestAnimationFrame(tick);
        else {
          setDisplayVal(end);
          setTimeout(() => setFlashClass(""), 200);
        }
      };
      requestAnimationFrame(tick);
      prevVal.current = value;
    }
  }, [value]);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="section-label">{label}</span>
        <span
          className={`font-mono text-xs font-semibold ${flashClass}`}
          style={{ color: "var(--text)" }}
        >
          {prefix}{displayVal}{suffix}
        </span>
      </div>
      <div className="metric-bar">
        <motion.div
          className="metric-fill"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: `linear-gradient(90deg, ${color}, ${glowColor})`,
            boxShadow: `0 0 8px ${glowColor}`,
          }}
        />
      </div>
    </div>
  );
}
