import { useLocation } from "@/state/LocationContext";

const messages = {
  searching: "Searching for your location.",
  live: "Location found.",
  weak: "Location is inaccurate.",
  unavailable: "Location is not available.",
  manual: "Location set manually.",
};

/**
 * Single polite live region for location status changes. The visible badge
 * updates every second ("updated 3 s ago"), so it must not be a live region itself.
 */
export function LocationAnnouncer() {
  const { displayStatus } = useLocation();
  return (
    <p role="status" className="sr-only">
      {messages[displayStatus]}
    </p>
  );
}
