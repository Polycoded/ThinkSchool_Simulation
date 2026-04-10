import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useGameStore } from "./store/gameStore";
import IntroScreen from "./components/IntroScreen";
import Dashboard from "./components/Dashboard";
import ApiKeyGate from "./components/ApiKeyGate";
import { Toaster } from "@/components/ui/toaster";
import { apiRequest } from "@/lib/queryClient";

type AppState = "checking" | "needs-key" | "ready";

export default function App() {
  const { sessionId } = useGameStore();
  const [appState, setAppState] = useState<AppState>("checking");

  useEffect(() => {
    // Check if key already set (e.g. via env var on server)
    apiRequest("GET", "/api/key-status")
      .then((r) => r.json())
      .then((d) => {
        setAppState(d.hasKey ? "ready" : "needs-key");
      })
      .catch(() => setAppState("needs-key"));
  }, []);

  if (appState === "checking") {
    return (
      <div style={{ minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg className="spinner" width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="12" stroke="var(--border-bright)" strokeWidth="3"/>
          <path d="M 16 4 A 12 12 0 0 1 28 16" stroke="var(--cyan)" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      </div>
    );
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {appState === "needs-key" ? (
          <motion.div
            key="key-gate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <ApiKeyGate onKeySet={() => setAppState("ready")} />
          </motion.div>
        ) : !sessionId ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <IntroScreen />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ minHeight: "100dvh" }}
          >
            <Dashboard />
          </motion.div>
        )}
      </AnimatePresence>
      <Toaster />
    </>
  );
}
