import { MapPin, Pencil, RotateCcw } from "lucide-react";
import { toast } from "sonner";

import { LocationStatusBadge } from "@/components/emergency/LocationStatusBadge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCoords } from "@/data/location";
import { useLocation } from "@/state/LocationContext";

interface LocationCardProps {
  /** Shows the "Adjust pin" action (map screen). */
  onAdjust?: () => void;
}

export function LocationCard({ onAdjust }: LocationCardProps) {
  const { coords, accuracy, displayStatus, resetToGps } = useLocation();
  const text = coords ? formatCoords(coords) : "Location unknown";

  async function copy() {
    if (!coords) return;
    await navigator.clipboard?.writeText(text);
    toast.success("Coordinates copied");
  }

  return (
    <Card className="gap-3 py-4 shadow-md">
      <div className="flex items-start gap-3 px-4">
        <MapPin className="mt-1 size-7 shrink-0 fill-foreground text-background" />
        <div className="flex flex-1 flex-col items-start gap-1">
          <h2 className="text-lg font-semibold">Your location</h2>
          <p className="text-lg tabular-nums">{text}</p>
          {displayStatus === "live" && (
            <p className="text-sm text-muted-foreground">Accuracy ±{accuracy} m</p>
          )}
          <LocationStatusBadge className="shadow-none" />
        </div>
      </div>
      <div className="mx-4 flex flex-wrap justify-end gap-2 border-t pt-3">
        {displayStatus === "manual" && (
          <Button variant="ghost" onClick={resetToGps}>
            <RotateCcw />
            Use GPS
          </Button>
        )}
        {onAdjust && (
          <Button variant="outline" onClick={onAdjust}>
            <Pencil />
            Adjust pin
          </Button>
        )}
        <Button variant="outline" onClick={copy} disabled={!coords} aria-label="Copy coordinates">
          Copy
        </Button>
      </div>
    </Card>
  );
}
