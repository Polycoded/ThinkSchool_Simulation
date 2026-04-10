import { motion } from "framer-motion";

interface PhaseData {
  phase: number;
  title: string;
  subtitle: string;
  date: string;
  location: string;
  narrative: string[];
  ambaniLesson: string;
  ambaniParallel: string;
  warning?: string;
}

const PHASES: Record<number, PhaseData> = {
  1: {
    phase: 1,
    title: "THE SACRIFICE",
    subtitle: "Capital Rotation",
    date: "April 2026",
    location: "Vellore, Tamil Nadu",
    narrative: [
      "A severe heatwave has crashed tomato prices to ₹3/kg. Farmers are dumping entire harvests on State Highway 66 — the smell reaches 3 kilometers.",
      "Your cold storage facility sits at 12% capacity. The local Mandi Agent, a man named Krishnamurthy, controls 40% of truck logistics in the district. He wants an 8% cut on everything that moves through your facility.",
      "You have ₹100 Lakhs in seed capital and two months before the next season begins. Every day of inaction costs you ₹50,000 in fixed operational costs.",
      "The farmers don't trust you yet. They trust Krishnamurthy. But Krishnamurthy's interests are opposed to theirs — and they don't know it.",
    ],
    ambaniLesson: "Capital Rotation",
    ambaniParallel: "Dhirubhai exported cardamom at a ₹100/ton loss to accumulate export credits 3x faster than rivals. He never cared about spice margin. The real profit was in polyester imports — 100-300% margins. He sacrificed ₹300/week on spices and made ₹900-1,900 from every polyester cycle.",
    warning: "The Mandi Agent is watching your every move. Choose carefully.",
  },
  2: {
    phase: 2,
    title: "THE BLOCKADE",
    subtitle: "Distribution Control",
    date: "October 2026",
    location: "Vellore–Chennai Corridor",
    narrative: [
      "You control the supply. 500+ farmers are onboarded. Your cold storage is running at 78% capacity. Krishnamurthy's business is down 60%.",
      "He has friends. Last Tuesday, three different truck fleet operators refused to pick up your crates, citing 'regulatory compliance checks.' The District Collector's office received a formal complaint about your 'unlicensed aggregation operations.'",
      "Your produce is sitting in cold storage. Every 48 hours of delay costs you ₹3.2 Lakhs in quality degradation and lost contracts. Two Chennai cloud kitchens are already calling other suppliers.",
      "You have the supply. You have the contracts. But your crates are physically trapped between your facility and your buyers.",
    ],
    ambaniLesson: "Distribution Control",
    ambaniParallel: "When Bombay Dyeing and Raymond blocked Vimal from wholesalers, Dhirubhai didn't negotiate. He opened 20 company-owned showrooms and 1,000+ franchise outlets. By 1979, Vimal had ₹1.55 billion in sales. He made the wholesalers irrelevant, not compliant.",
    warning: "Every hour your produce sits in storage is a leverage point bleeding out.",
  },
  3: {
    phase: 3,
    title: "THE EXPIRY PIVOT",
    subtitle: "Escaping Commodities",
    date: "February 2028",
    location: "Vellore · Chennai",
    narrative: [
      "AgroVault Capital — VC-funded, Bangalore-based — has entered Tamil Nadu with ₹500 Crores. They're building 50 cold storage hubs across the state. Three are planned within 15km of your facility.",
      "Their infrastructure will be 4x your capacity at 60% of your operational cost. They have government clearances already signed. They have access to cheaper debt. They will win on infrastructure.",
      "Their acquisition team called you last Monday. They'll buy your physical sheds and trucks for ₹2 Crores. Reasonable price for the steel.",
      "But you have something they don't: two years of farmer reliability scores, harvest timing data, pricing floor models, and 15 retail partners locked in on digital credit terms.",
    ],
    ambaniLesson: "Escaping Commodities",
    ambaniParallel: "Dhirubhai pivoted out of polyester into Reliance Refinery before the polyester margin compressed. He sold the trading business's momentum and used it to build India's largest private refinery. He never waited for the tide to turn — he built his next business at the peak of the current one.",
    warning: "AgroVault's ₹500 Cr will make your steel worthless. Your data is a different conversation.",
  },
};

interface Props {
  phase: number;
}

export default function SituationTerminal({ phase }: Props) {
  const data = PHASES[Math.min(phase, 3)] || PHASES[3];

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
  };
  const line = {
    hidden: { opacity: 0, x: -8 },
    show: { opacity: 1, x: 0, transition: { type: "spring", damping: 20, stiffness: 200 } },
  };

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Terminal header */}
      <div
        style={{
          padding: "14px 20px",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          background: "var(--surface)",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", gap: "6px" }}>
          <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--red)", opacity: 0.8 }} />
          <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--amber)", opacity: 0.8 }} />
          <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--green)", opacity: 0.8 }} />
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-faint)", letterSpacing: "0.06em" }}>
          situation_terminal.log
        </div>
        <div style={{ marginLeft: "auto", display: "flex", align: "center", gap: "8px" }}>
          <div style={{ padding: "2px 8px", borderRadius: "3px", background: "rgba(0,207,255,0.08)", border: "1px solid rgba(0,207,255,0.2)", fontFamily: "var(--font-mono)", fontSize: "9px", color: "var(--cyan)", letterSpacing: "0.1em" }}>
            {data.location}
          </div>
          <div style={{ padding: "2px 8px", borderRadius: "3px", background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.2)", fontFamily: "var(--font-mono)", fontSize: "9px", color: "var(--amber)", letterSpacing: "0.1em" }}>
            {data.date}
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: "auto", padding: "24px 20px" }}>
        <motion.div variants={stagger} initial="hidden" animate="show" key={phase}>

          {/* Phase label */}
          <motion.div variants={line} style={{ marginBottom: "20px" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
              <div style={{
                fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.15em",
                color: "var(--cyan)", textTransform: "uppercase",
                padding: "3px 8px", borderRadius: "3px",
                background: "rgba(0,207,255,0.06)", border: "1px solid rgba(0,207,255,0.2)",
              }}>
                PHASE {data.phase}/3
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.1em", color: "var(--text-faint)", textTransform: "uppercase" }}>
                LESSON: {data.ambaniLesson}
              </div>
            </div>
          </motion.div>

          {/* Title */}
          <motion.div variants={line} style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: "var(--font-mono)", fontSize: "26px", fontWeight: 700, color: "var(--text)", letterSpacing: "0.02em", marginBottom: "4px", lineHeight: 1.1 }}>
              {data.title}
            </h2>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-faint)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
              {data.subtitle}
            </div>
          </motion.div>

          {/* Narrative paragraphs */}
          <div style={{ marginBottom: "28px" }}>
            {data.narrative.map((para, i) => (
              <motion.p
                key={i}
                variants={line}
                style={{
                  fontSize: "13.5px",
                  lineHeight: 1.8,
                  color: i === 0 ? "var(--text)" : "var(--text-muted)",
                  marginBottom: "14px",
                  borderLeft: i === 0 ? "2px solid var(--cyan)" : "none",
                  paddingLeft: i === 0 ? "14px" : "0",
                }}
              >
                {para}
              </motion.p>
            ))}
          </div>

          {/* Warning */}
          {data.warning && (
            <motion.div
              variants={line}
              style={{
                padding: "12px 16px",
                borderRadius: "6px",
                background: "rgba(255,59,92,0.06)",
                border: "1px solid rgba(255,59,92,0.2)",
                marginBottom: "24px",
                display: "flex",
                gap: "10px",
                alignItems: "flex-start",
              }}
            >
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--red)", marginTop: "5px", flexShrink: 0, boxShadow: "0 0 6px var(--red)" }} />
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--red)", letterSpacing: "0.04em", lineHeight: 1.6 }}>
                {data.warning}
              </div>
            </motion.div>
          )}

          {/* Ambani Parallel */}
          <motion.div
            variants={line}
            style={{
              padding: "16px 18px",
              borderRadius: "8px",
              background: "var(--surface-raised)",
              border: "1px solid var(--border-bright)",
              borderLeft: "3px solid var(--amber)",
            }}
          >
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.15em", color: "var(--amber)", textTransform: "uppercase", marginBottom: "10px" }}>
              DHIRUBHAI PARALLEL
            </div>
            <p style={{ fontSize: "12.5px", lineHeight: 1.75, color: "var(--text-muted)" }}>
              {data.ambaniParallel}
            </p>
          </motion.div>

        </motion.div>
      </div>
    </div>
  );
}
