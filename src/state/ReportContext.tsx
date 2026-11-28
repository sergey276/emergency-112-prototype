import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import type { EmergencyType } from "@/data/emergencies";

export interface SentDetail {
  id: number;
  text: string;
  sentAt: number;
}

interface ReportValue {
  details: Record<EmergencyType, SentDetail[]>;
  sendDetail: (type: EmergencyType, text: string) => void;
}

const ReportContext = createContext<ReportValue | null>(null);

/** Details the user sent to the dispatcher (simulated, kept in memory only). */
export function ReportProvider({ children }: { children: ReactNode }) {
  const [details, setDetails] = useState<Record<EmergencyType, SentDetail[]>>({
    fire: [],
    accident: [],
    other: [],
  });

  const sendDetail = useCallback((type: EmergencyType, text: string) => {
    setDetails((d) => ({
      ...d,
      [type]: [...d[type], { id: Date.now(), text, sentAt: Date.now() }],
    }));
  }, []);

  const value = useMemo(() => ({ details, sendDetail }), [details, sendDetail]);
  return <ReportContext.Provider value={value}>{children}</ReportContext.Provider>;
}

export function useReport() {
  const ctx = useContext(ReportContext);
  if (!ctx) throw new Error("useReport must be used inside <ReportProvider>");
  return ctx;
}
