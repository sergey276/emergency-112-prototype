import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { BASE_COORDS, type Coords } from "@/data/location";
import { useSimulation } from "@/state/SimulationContext";

export type LocationStatus = "searching" | "live" | "weak" | "unavailable";

export interface LocationState {
  status: LocationStatus;
  /** Position that will be shared with the dispatcher (GPS or manually adjusted). */
  coords: Coords | null;
  /** Accuracy radius in metres, null when unknown. */
  accuracy: number | null;
  updatedAt: number | null;
  source: "gps" | "manual";
  /** Address / landmark typed by the user when GPS is unreliable. */
  manualAddress: string;
}

/** Status shown to the user – a manually placed pin overrides the GPS status. */
export type DisplayStatus = LocationStatus | "manual";

interface LocationValue extends LocationState {
  displayStatus: DisplayStatus;
  /** True when the dispatcher would not get a reliable position from GPS alone. */
  hasProblem: boolean;
  setManualCoords: (coords: Coords) => void;
  setManualAddress: (address: string) => void;
  resetToGps: () => void;
  refresh: () => void;
}

const LocationContext = createContext<LocationValue | null>(null);

const SEARCH_DURATION_MS = 1500;
const LIVE_UPDATE_MS = 2000;

/** Simulated GPS fix for each simulation mode. */
function gpsFix(mode: "live" | "weak"): Pick<LocationState, "coords" | "accuracy"> {
  if (mode === "weak") {
    // A weak indoor fix – off by ~130 m and with a large accuracy radius.
    return {
      coords: { lat: BASE_COORDS.lat + 0.0009, lng: BASE_COORDS.lng - 0.0011 },
      accuracy: 180,
    };
  }
  // Exactly the position shown in the Figma frames (48.71640, 21.26110, ±5 m).
  return { coords: { ...BASE_COORDS }, accuracy: 5 };
}

export function LocationProvider({ children }: { children: ReactNode }) {
  const { gpsMode } = useSimulation();
  const [refreshKey, setRefreshKey] = useState(0);
  // A working GPS starts "LIVE" right away, as in the Figma frames.
  const [state, setState] = useState<LocationState>(() => ({
    status: gpsMode === "live" ? "live" : "searching",
    ...(gpsMode === "live" ? gpsFix("live") : { coords: null, accuracy: null }),
    updatedAt: gpsMode === "live" ? Date.now() : null,
    source: "gps",
    manualAddress: "",
  }));

  // (Re)acquire a GPS fix whenever the simulated GPS mode changes or the user refreshes.
  useEffect(() => {
    const instant = gpsMode === "live" && refreshKey === 0;
    if (!instant) setState((s) => (s.source === "manual" ? s : { ...s, status: "searching" }));

    const timeout = window.setTimeout(
      () => {
        setState((s) => {
          if (s.source === "manual") return s;
          if (gpsMode === "unavailable") {
            return { ...s, status: "unavailable", coords: null, accuracy: null, updatedAt: null };
          }
          return { ...s, status: gpsMode, ...gpsFix(gpsMode), updatedAt: Date.now() };
        });
      },
      instant ? 0 : SEARCH_DURATION_MS,
    );

    // Live position keeps updating while GPS works.
    const interval =
      gpsMode === "unavailable"
        ? undefined
        : window.setInterval(() => {
            setState((s) =>
              s.source === "manual" || s.status === "searching"
                ? s
                : { ...s, ...gpsFix(gpsMode), updatedAt: Date.now() },
            );
          }, LIVE_UPDATE_MS);

    return () => {
      window.clearTimeout(timeout);
      if (interval) window.clearInterval(interval);
    };
  }, [gpsMode, refreshKey]);

  const setManualCoords = useCallback((coords: Coords) => {
    setState((s) => ({ ...s, coords, source: "manual", updatedAt: Date.now() }));
  }, []);

  const setManualAddress = useCallback((manualAddress: string) => {
    setState((s) => ({ ...s, manualAddress }));
  }, []);

  const resetToGps = useCallback(() => {
    setState((s) => ({ ...s, source: "gps" }));
    setRefreshKey((k) => k + 1);
  }, []);

  const refresh = useCallback(() => setRefreshKey((k) => k + 1), []);

  const value = useMemo(() => {
    const displayStatus: DisplayStatus = state.source === "manual" ? "manual" : state.status;
    return {
      ...state,
      displayStatus,
      hasProblem: displayStatus === "weak" || displayStatus === "unavailable",
      setManualCoords,
      setManualAddress,
      resetToGps,
      refresh,
    };
  }, [state, setManualCoords, setManualAddress, resetToGps, refresh]);

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
}

export function useLocation() {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error("useLocation must be used inside <LocationProvider>");
  return ctx;
}
