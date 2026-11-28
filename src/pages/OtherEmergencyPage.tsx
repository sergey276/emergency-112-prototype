import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, RefreshCw, Send } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { LocationProblem } from "@/components/emergency/LocationProblem";
import { LocationStatusBadge } from "@/components/emergency/LocationStatusBadge";
import { MapControls } from "@/components/emergency/MapControls";
import { SimulatedMap } from "@/components/emergency/SimulatedMap";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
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
          <button onClick={refresh} className="flex flex-col items-center text-xs text-muted-foreground">
            <RefreshCw className="size-5 text-foreground" />
            Update in real time
          </button>
        </div>

        <LocationProblem mapLink="/map?for=other" />

        <div className="flex flex-col gap-3 rounded-xl border bg-muted p-4">
          <p className="flex items-center gap-3 font-medium">
            <Send className="size-5" />
            Describe your problem:
          </p>
          <Textarea
            placeholder="Tap and describe your problem..."
            className="border-0 bg-transparent px-0 shadow-none"
          />
        </div>

        <Button asChild variant="outline" size="xl">
          <Link to="/emergency/other/call">
            <Phone />
            Call 112
          </Link>
        </Button>
      </div>
    </>
  );
}
