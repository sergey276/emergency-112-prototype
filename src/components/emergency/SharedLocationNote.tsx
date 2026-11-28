import { CircleCheck, TriangleAlert } from "lucide-react";

import { formatCoords } from "@/data/location";
import { useLocation } from "@/state/LocationContext";

/** Tells the caller what location the dispatcher has received. */
export function SharedLocationNote() {
  const { coords, manualAddress, displayStatus } = useLocation();

  if (!coords && !manualAddress) {
    return (
      <p className="flex items-start gap-2 text-sm">
        <TriangleAlert className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
        Your location could not be shared – say your address to the dispatcher.
      </p>
    );
  }

  return (
    <p className="flex items-start gap-2 text-sm">
      <CircleCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
      <span>
        Location shared with the dispatcher:{" "}
        <span className="font-medium tabular-nums">
          {[coords && formatCoords(coords), manualAddress].filter(Boolean).join(" · ")}
        </span>
        {displayStatus === "weak" && " (inaccurate)"}
      </span>
    </p>
  );
}
