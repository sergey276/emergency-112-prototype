import { Link } from "react-router-dom";
import { ChevronRight, MapPin } from "lucide-react";

import { LocationStatusBadge } from "@/components/emergency/LocationStatusBadge";
import { formatCoords } from "@/data/location";
import { useLanguage } from "@/i18n/LanguageContext";
import { useLocation } from "@/state/LocationContext";

/**
 * Compact location row on the emergency screen – the user sees what will be shared
 * with the dispatcher without leaving the flow; the map is one tap away.
 */
export function LocationSummary({ mapLink }: { mapLink: string }) {
  const { t } = useLanguage();
  const { coords, accuracy, displayStatus, manualAddress } = useLocation();

  const value = coords
    ? formatCoords(coords)
    : displayStatus === "searching"
      ? t.location.searching
      : t.location.unknown;

  return (
    <Link
      to={mapLink}
      className="flex gap-3 rounded-xl border bg-muted p-4 outline-none hover:border-foreground/40 focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <MapPin className="mt-0.5 size-6 shrink-0" aria-hidden="true" />
      <span className="flex min-w-0 flex-1 flex-col items-start gap-1">
        <span className="text-sm text-muted-foreground">{t.location.sharedWith112}</span>
        <span className="text-lg font-medium tabular-nums">{value}</span>
        {manualAddress && <span className="text-sm">“{manualAddress}”</span>}
        {displayStatus === "live" && accuracy !== null && (
          <span className="text-sm text-muted-foreground">{t.location.accuracy(accuracy)}</span>
        )}
        <span className="mt-1 flex w-full flex-wrap items-center justify-between gap-2">
          <LocationStatusBadge className="h-7 shadow-none" />
          <span className="flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline">
            {t.location.checkOnMap}
            <ChevronRight className="size-4" aria-hidden="true" />
          </span>
        </span>
      </span>
    </Link>
  );
}
