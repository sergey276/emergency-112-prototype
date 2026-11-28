import { useCallback, useEffect, useState } from "react";

import { useSimulation } from "@/state/SimulationContext";

export type CallPhase = "connecting" | "connected" | "failed";

const CONNECT_DELAY_MS = 2000;

/** Simulated phone call – connects or fails depending on the simulation settings. */
export function useCallSimulation() {
  const { callMode } = useSimulation();
  const [phase, setPhase] = useState<CallPhase>("connecting");
  const [attempt, setAttempt] = useState(0);
  const [connectedAt, setConnectedAt] = useState<number | null>(null);

  useEffect(() => {
    setPhase("connecting");
    const id = window.setTimeout(() => {
      // In "fails" mode only the first attempt fails, so recovery via retry can be shown.
      if (callMode === "fails" && attempt === 0) {
        setPhase("failed");
      } else {
        setPhase("connected");
        setConnectedAt(Date.now());
      }
    }, CONNECT_DELAY_MS);
    return () => window.clearTimeout(id);
  }, [attempt, callMode]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);

  return { phase, connectedAt, retry };
}

export function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
