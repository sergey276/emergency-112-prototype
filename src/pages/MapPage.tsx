import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check, Info } from "lucide-react";
import { toast } from "sonner";

import { PageHeader } from "@/components/layout/PageHeader";
import { LocationCard } from "@/components/emergency/LocationCard";
import { MapControls } from "@/components/emergency/MapControls";
import { SimulatedMap } from "@/components/emergency/SimulatedMap";
import { Button } from "@/components/ui/button";
import { isEmergencyType } from "@/data/emergencies";
import type { Coords } from "@/data/location";
import { useLanguage } from "@/i18n/LanguageContext";
import { useLocation } from "@/state/LocationContext";

export function MapPage() {
  const { t } = useLanguage();
  const { coords, accuracy, displayStatus, hasProblem, setManualCoords } = useLocation();
  const [zoom, setZoom] = useState(1);
  const [adjusting, setAdjusting] = useState(false);
  const [params] = useSearchParams();
  const next = params.get("for") ?? undefined;
  const returnTo = isEmergencyType(next) ? `/emergency/${next}` : undefined;

  // With weak / no GPS the user can place the pin right away.
  const canPick = adjusting || hasProblem;

  function pick(position: Coords, via: "pointer" | "keyboard") {
    setManualCoords(position);
    // Keyboard users move the pin step by step, so stay in adjust mode for them.
    if (via === "pointer") {
      setAdjusting(false);
      toast.success(t.map.pinMoved);
    }
  }

  const hint = canPick
    ? t.map.hintPick
    : displayStatus === "searching"
      ? t.map.hintSearching
      : t.map.hintCheck;

  return (
    <>
      <PageHeader title={t.map.title} />
      <p aria-live="polite" className="flex items-center gap-3 border-b bg-background px-5 py-3">
        <Info className="size-5 shrink-0 fill-foreground text-background" />
        {hint}
      </p>
      <div className="relative flex flex-1 flex-col lg:flex-row">
        <SimulatedMap
          coords={coords}
          accuracy={displayStatus === "manual" ? null : accuracy}
          zoom={zoom}
          onPick={canPick ? pick : undefined}
          className="min-h-[600px] flex-1"
        >
          <div className="absolute top-4 right-4">
            <MapControls zoom={zoom} onZoomChange={setZoom} onRecenter={() => setZoom(1)} />
          </div>
        </SimulatedMap>

        <aside
          aria-label={t.location.yourLocation}
          className="absolute inset-x-4 bottom-4 flex flex-col gap-3 lg:static lg:w-96 lg:justify-end lg:border-l lg:p-6"
        >
          <LocationCard
            onAdjust={!canPick && displayStatus !== "searching" ? () => setAdjusting(true) : undefined}
          />
          {returnTo && (
            <Button asChild size="lg" className="shadow-md">
              <Link to={returnTo}>
                <Check />
                {coords ? t.map.continue : t.map.continueWithout}
              </Link>
            </Button>
          )}
        </aside>
      </div>
    </>
  );
}
