import { useCallback, useEffect, useState } from "react";

import { useSimulation } from "@/state/SimulationContext";

export type CallPhase = "calling" | "failed";

const FAIL_DELAY_MS = 2000;

/**
 * Simulated phone call. Normally it stays "Calling 112..." as in the Figma frame;
 * with `?call=fails` the first attempt fails, so recovery via retry can be shown.
 */
export function useCallSimulation() {
  const { callMode } = useSimulation();
  const [phase, setPhase] = useState<CallPhase>("calling");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setPhase("calling");
    if (callMode !== "fails" || attempt > 0) return;
    const id = window.setTimeout(() => setPhase("failed"), FAIL_DELAY_MS);
    return () => window.clearTimeout(id);
  }, [attempt, callMode]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);

  return { phase, retry };
}
