import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

/**
 * Simulation settings for the prototype. There is no backend – GPS and the phone
 * call are simulated, and these settings let us demonstrate problem states.
 * Initial values can be set via URL query, e.g. `?gps=unavailable&call=fails`.
 */
export type GpsMode = "live" | "weak" | "unavailable";
export type CallMode = "connects" | "fails";

interface SimulationValue {
  gpsMode: GpsMode;
  callMode: CallMode;
  setGpsMode: (mode: GpsMode) => void;
  setCallMode: (mode: CallMode) => void;
}

const SimulationContext = createContext<SimulationValue | null>(null);

function readInitial<T extends string>(param: string, allowed: readonly T[], fallback: T): T {
  const value = new URLSearchParams(window.location.search).get(param);
  return allowed.includes(value as T) ? (value as T) : fallback;
}

export function SimulationProvider({ children }: { children: ReactNode }) {
  const [gpsMode, setGpsMode] = useState<GpsMode>(() =>
    readInitial("gps", ["live", "weak", "unavailable"] as const, "live"),
  );
  const [callMode, setCallMode] = useState<CallMode>(() =>
    readInitial("call", ["connects", "fails"] as const, "connects"),
  );

  const value = useMemo(
    () => ({ gpsMode, callMode, setGpsMode, setCallMode }),
    [gpsMode, callMode],
  );

  return <SimulationContext.Provider value={value}>{children}</SimulationContext.Provider>;
}

export function useSimulation() {
  const ctx = useContext(SimulationContext);
  if (!ctx) throw new Error("useSimulation must be used inside <SimulationProvider>");
  return ctx;
}
