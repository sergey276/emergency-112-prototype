import { useState } from "react";
import { MapPin, RefreshCw } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { CallButton } from "@/components/emergency/CallButton";
import { DetailsForm } from "@/components/emergency/DetailsForm";
import { LocationProblem } from "@/components/emergency/LocationProblem";
import { LocationStatusBadge } from "@/components/emergency/LocationStatusBadge";
import { MapControls } from "@/components/emergency/MapControls";
import { SimulatedMap } from "@/components/emergency/SimulatedMap";
import { Button } from "@/components/ui/button";
import { emergencies } from "@/data/emergencies";
import { formatCoords } from "@/data/location";
import { useLocation } from "@/state/LocationContext";

export function OtherEmergencyPage() {
  const emergency = emergencies.other;
  const { coords, accuracy, displayStatus, hasProblem, setManualCoords, refresh } = useLocation();
  const [zoom, setZoom] = useState(1);

  return (
    <>
      <PageHeader title={emergency.screenTitle} />
      <div className="mx-auto flex w-full max-w-md flex-col gap-5 px-5 py-6">
        <div>
          <h2 className="text-4xl font-bold">{emergency.question}</h2>
          <p className="mt-2 text-lg text-muted-foreground">{emergency.subtitle}</p>
        </div>

        <CallButton type="other" />

        <SimulatedMap
          coords={coords}
          accuracy={displayStatus === "manual" ? null : accuracy}
          zoom={zoom}
          onPick={hasProblem ? setManualCoords : undefined}
          className="aspect-[4/3] rounded-xl border"
        >
          <div className="absolute top-3 left-3 flex items-start gap-3">
            <MapControls zoom={zoom} onZoomChange={setZoom} onRecenter={() => setZoom(1)} />
            <LocationStatusBadge />
          </div>
        </SimulatedMap>

        <div className="flex items-center gap-4 rounded-xl border bg-muted p-4">
          <MapPin className="size-6 shrink-0" />
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">
              {displayStatus === "manual"
                ? "Location set manually:"
                : `GPS coordinates (±${accuracy ?? "?"} m):`}
            </p>
            <p className="text-lg font-medium tabular-nums">
              {coords ? formatCoords(coords) : "Unknown"}
            </p>
          </div>
          <Button variant="ghost" onClick={refresh}>
            <RefreshCw />
            Refresh
          </Button>
        </div>

        <LocationProblem mapLink="/map?for=other" />

        <DetailsForm
          type="other"
          label="Describe your situation"
          hint="What happened, how many people need help and anything that helps rescuers find you."
        />
      </div>
    </>
  );
}
