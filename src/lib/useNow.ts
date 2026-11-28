import { useEffect, useState } from "react";

/** Returns the current timestamp, re-rendering every `intervalMs`. */
export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);

  return now;
}

export function secondsAgo(timestamp: number, now: number) {
  return Math.max(0, Math.round((now - timestamp) / 1000));
}
