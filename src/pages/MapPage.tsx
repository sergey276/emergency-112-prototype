import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Info } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { LiveBadge } from "@/components/emergency/LiveBadge";
import { LocationCard } from "@/components/emergency/LocationCard";
import { MapControls } from "@/components/emergency/MapControls";
import { SimulatedMap } from "@/components/emergency/SimulatedMap";
import { isEmergencyType } from "@/data/emergencies";
import { useLocation } from "@/state/LocationContext";

export function MapPage() {
  const { coords, accuracy } = useLocation();
  const [zoom, setZoom] = useState(1);
  const [params] = useSearchParams();
  const next = params.get("for") ?? undefined;

  return (
    <>
      <PageHeader title="Map" />
      <SimulatedMap coords={coords} accuracy={accuracy} zoom={zoom} className="min-h-[560px] flex-1">
        <div className="absolute inset-x-4 top-4 flex flex-col gap-3 pr-16">
          <LiveBadge />
          <div className="flex items-center gap-3 rounded-xl border bg-background p-3 shadow-sm">
            <Info className="size-6 shrink-0 fill-foreground text-background" />
            Check that the pin shows where you are, then continue.
          </div>
        </div>
        <div className="absolute top-4 right-4">
          <MapControls zoom={zoom} onZoomChange={setZoom} onRecenter={() => setZoom(1)} />
        </div>
        <div className="absolute inset-x-4 bottom-4">
          <LocationCard
            continueTo={isEmergencyType(next) ? `/emergency/${next}` : undefined}
          />
        </div>
      </SimulatedMap>
    </>
  );
}
