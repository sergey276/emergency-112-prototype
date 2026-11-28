import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check, Info } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { LiveBadge } from "@/components/emergency/LiveBadge";
import { LocationCard } from "@/components/emergency/LocationCard";
import { MapControls } from "@/components/emergency/MapControls";
import { SimulatedMap } from "@/components/emergency/SimulatedMap";
import { Button } from "@/components/ui/button";
import { isEmergencyType } from "@/data/emergencies";
import { useLocation } from "@/state/LocationContext";

export function MapPage() {
  const { coords, accuracy } = useLocation();
  const [zoom, setZoom] = useState(1);
  const [params] = useSearchParams();
  const next = params.get("for") ?? undefined;
  const returnTo = isEmergencyType(next) ? `/emergency/${next}` : undefined;

  return (
    <>
      <PageHeader title="Map" />
      <SimulatedMap coords={coords} accuracy={accuracy} zoom={zoom} className="min-h-[560px] flex-1">
        <div className="absolute inset-x-4 top-4 flex flex-col gap-3 pr-16">
          <LiveBadge />
          <div className="flex items-center gap-3 rounded-xl border bg-background p-3 shadow-sm">
            <Info className="size-6 shrink-0 fill-foreground text-background" />
            Check that the pin shows where you are.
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
                Location is correct – continue
              </Link>
            </Button>
          )}
        </div>
      </SimulatedMap>
    </>
  );
}
