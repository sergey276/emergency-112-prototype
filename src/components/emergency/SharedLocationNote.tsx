import { CircleCheck, TriangleAlert } from "lucide-react";

import { formatCoords } from "@/data/location";
import { useLanguage } from "@/i18n/LanguageContext";
import { useLocation } from "@/state/LocationContext";

/** Tells the caller what location the dispatcher has received. */
export function SharedLocationNote() {
  const { t } = useLanguage();
  const { coords, manualAddress, displayStatus } = useLocation();

  if (!coords && !manualAddress) {
    return (
      <p className="mt-1 flex items-start gap-2 text-xs">
        <TriangleAlert className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
        {t.call.sharedLocationMissing}
      </p>
    );
  }

  return (
    <p className="mt-1 flex items-start gap-2 text-xs">
      <CircleCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
      <span>
        {t.call.sharedLocation}{" "}
        <span className="font-medium tabular-nums">
          {[coords && formatCoords(coords), manualAddress].filter(Boolean).join(" · ")}
        </span>
        {displayStatus === "weak" && ` ${t.call.inaccurate}`}
      </span>
    </p>
  );
}
