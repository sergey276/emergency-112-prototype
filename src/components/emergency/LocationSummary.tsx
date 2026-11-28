import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

import { LocationStatusText } from "@/components/emergency/LocationStatusText";
import { formatCoords } from "@/data/location";
import { useLanguage } from "@/i18n/LanguageContext";
import { useLocation } from "@/state/LocationContext";

/**
 * Location shared with 112, shown on the emergency screen (the map step was removed
 * from the main flow). Styled like the "What now?" box of the Figma frame.
 */
export function LocationSummary({ mapLink }: { mapLink: string }) {
  const { t } = useLanguage();
  const { coords, displayStatus, manualAddress } = useLocation();

  const value = coords
    ? formatCoords(coords)
    : displayStatus === "searching"
      ? t.location.searching
      : t.location.unknown;

  return (
    <Link
      to={mapLink}
      aria-label={`${t.location.yourLocation}: ${value}. ${t.location.checkOnMap}`}
      className="flex items-center gap-3 rounded-lg border px-4 py-2 outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[13px] font-semibold">
          {t.location.yourLocation}: <span className="tabular-nums">{value}</span>
        </span>
        {manualAddress && <span className="text-[13px]">“{manualAddress}”</span>}
        <LocationStatusText />
      </span>
      <ChevronRight className="size-5 shrink-0 stroke-[1.75]" />
    </Link>
  );
}
