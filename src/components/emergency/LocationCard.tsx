import { MapPin, RotateCcw } from "lucide-react";
import { toast } from "sonner";

import { LocationStatusBadge } from "@/components/emergency/LocationStatusBadge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCoords } from "@/data/location";
import { useLocation } from "@/state/LocationContext";

export function LocationCard() {
  const { coords, accuracy, displayStatus, resetToGps } = useLocation();
  const text = coords ? formatCoords(coords) : "Location unknown";

  async function copy() {
    if (!coords) return;
    await navigator.clipboard?.writeText(text);
    toast.success("Coordinates copied");
  }

  return (
    <Card className="gap-3 py-4 shadow-md">
      <div className="flex items-center gap-4 px-5">
        <MapPin className="size-8 shrink-0 fill-foreground text-background" />
        <div className="flex-1">
          <h2 className="text-xl font-semibold">Your location</h2>
          <p className="text-lg tabular-nums">{text}</p>
          {displayStatus === "live" && (
            <p className="text-sm text-muted-foreground">Accuracy ±{accuracy} m</p>
          )}
        </div>
      </div>
      <div className="mx-5 flex flex-wrap items-center justify-between gap-3 border-t pt-3">
        <LocationStatusBadge className="shadow-none" />
        <div className="flex gap-2">
          {displayStatus === "manual" && (
            <Button variant="ghost" onClick={resetToGps}>
              <RotateCcw />
              Use GPS
            </Button>
          )}
          <Button variant="outline" onClick={copy} disabled={!coords}>
            Copy
          </Button>
        </div>
      </div>
    </Card>
  );
}
