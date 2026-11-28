import { Link } from "react-router-dom";
import { ChevronRight, MapPin } from "lucide-react";

import { formatCoords } from "@/data/location";
import { useLocation } from "@/state/LocationContext";

/**
 * Compact location row on the emergency screen – the user sees what will be shared
 * with the dispatcher without leaving the flow; the map is one tap away.
 */
export function LocationSummary({ mapLink }: { mapLink: string }) {
  const { coords, accuracy } = useLocation();

  return (
    <Link
      to={mapLink}
      className="flex items-center gap-4 rounded-xl border bg-muted p-4 outline-none hover:border-foreground/40 focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <MapPin className="size-6 shrink-0" aria-hidden="true" />
      <span className="flex flex-1 flex-col">
        <span className="text-sm text-muted-foreground">Location shared with 112</span>
        <span className="text-lg font-medium tabular-nums">
          {coords ? formatCoords(coords) : "Searching…"}
        </span>
        {accuracy !== null && (
          <span className="text-sm text-muted-foreground">Accuracy ±{accuracy} m</span>
        )}
      </span>
      <span className="flex items-center gap-1 text-sm font-medium">
        Check on map
        <ChevronRight className="size-5" aria-hidden="true" />
      </span>
    </Link>
  );
}
