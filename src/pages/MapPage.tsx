import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check, Info, Pencil } from "lucide-react";
import { toast } from "sonner";

import { PageHeader } from "@/components/layout/PageHeader";
import { LocationCard } from "@/components/emergency/LocationCard";
import { LocationStatusBadge } from "@/components/emergency/LocationStatusBadge";
import { MapControls } from "@/components/emergency/MapControls";
import { SimulatedMap } from "@/components/emergency/SimulatedMap";
import { Button } from "@/components/ui/button";
import { isEmergencyType } from "@/data/emergencies";
import type { Coords } from "@/data/location";
import { useLocation } from "@/state/LocationContext";

export function MapPage() {
  const { coords, accuracy, displayStatus, hasProblem, setManualCoords } = useLocation();
  const [zoom, setZoom] = useState(1);
  const [adjusting, setAdjusting] = useState(false);
  const [params] = useSearchParams();
  const next = params.get("for") ?? undefined;
  const returnTo = isEmergencyType(next) ? `/emergency/${next}` : undefined;

  // With weak / no GPS the user can place the pin right away.
  const canPick = adjusting || hasProblem;

  function pick(position: Coords) {
    setManualCoords(position);
    setAdjusting(false);
    toast.success("Pin moved – this location will be shared");
  }

  const hint = canPick
    ? "Tap the map where you are to move the pin."
    : displayStatus === "searching"
      ? "Looking for your position…"
      : "Check that the pin shows where you are.";

  return (
    <>
      <PageHeader title="Map" />
      <SimulatedMap
        coords={coords}
        accuracy={displayStatus === "manual" ? null : accuracy}
        zoom={zoom}
        onPick={canPick ? pick : undefined}
        className="min-h-[560px] flex-1"
      >
        <div className="absolute inset-x-4 top-4 flex flex-col items-start gap-3 pr-16">
          <LocationStatusBadge />
          <div className="flex w-full items-center gap-3 rounded-xl border bg-background p-3 shadow-sm">
            <Info className="size-6 shrink-0 fill-foreground text-background" />
            <span className="flex-1">{hint}</span>
            {!canPick && displayStatus !== "searching" && (
              <Button variant="outline" size="sm" onClick={() => setAdjusting(true)}>
                <Pencil />
                Adjust
              </Button>
            )}
          </div>
        </div>
        <div className="absolute top-4 right-4">
          <MapControls zoom={zoom} onZoomChange={setZoom} onRecenter={() => setZoom(1)} />
        </div>
        <div className="absolute inset-x-4 bottom-4 flex flex-col gap-3">
          <LocationCard />
          {returnTo && (
            <Button asChild size="lg" className="shadow-md">
              <Link to={returnTo}>
                <Check />
                {coords ? "Location is correct – continue" : "Continue without location"}
              </Link>
            </Button>
          )}
        </div>
      </SimulatedMap>
    </>
  );
}
