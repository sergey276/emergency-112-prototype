import { useLanguage } from "@/i18n/LanguageContext";
import { useLocation } from "@/state/LocationContext";

/**
 * Single polite live region for location status changes. The visible badge
 * updates every second ("updated 3 s ago"), so it must not be a live region itself.
 */
export function LocationAnnouncer() {
  const { t } = useLanguage();
  const { displayStatus } = useLocation();
  return (
    <p role="status" className="sr-only">
      {t.announcer[displayStatus]}
    </p>
  );
}
