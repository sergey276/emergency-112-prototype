import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Info } from "lucide-react";
import { toast } from "sonner";

import { PageHeader } from "@/components/layout/PageHeader";
import { LocationCard } from "@/components/emergency/LocationCard";
import { LocationStatusBadge } from "@/components/emergency/LocationStatusBadge";
import { RecenterButton, ZoomControls } from "@/components/emergency/MapControls";
import { SimulatedMap } from "@/components/emergency/SimulatedMap";
import { Button } from "@/components/ui/button";
import { isEmergencyType } from "@/data/emergencies";
import type { Coords } from "@/data/location";
import { useLanguage } from "@/i18n/LanguageContext";
import { useLocation } from "@/state/LocationContext";

/** Figma frame 03 · Map (360 × 720). */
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
      <PageHeader title={t.map.title} variant="map" />
      <div className="relative flex flex-1 flex-col lg:flex-row">
        <SimulatedMap
          coords={coords}
          accuracy={displayStatus === "manual" ? null : accuracy}
          zoom={zoom}
          onPick={canPick ? pick : undefined}
          className="min-h-[538px] flex-1"
        >
          <div className="pointer-events-none absolute top-[25px] right-[75px] left-6 flex flex-col items-start gap-2.5">
            <LocationStatusBadge />
            <p
              aria-live="polite"
              className="flex min-h-[55px] w-full max-w-[261px] items-center gap-2.5 rounded-xl border bg-background px-3 py-2 text-[13px] leading-[17px] shadow-sm"
            >
              <Info className="size-5 shrink-0 fill-foreground text-background" />
              {hint}
            </p>
          </div>
          <div className="absolute top-[54px] right-[19px] flex flex-col gap-[13px]">
            <ZoomControls zoom={zoom} onZoomChange={setZoom} />
            <RecenterButton onClick={() => setZoom(1)} />
          </div>
        </SimulatedMap>

        <aside
          aria-label={t.location.yourLocation}
          className="absolute right-[17px] bottom-[18px] left-[21px] flex flex-col gap-2.5 lg:static lg:w-96 lg:justify-end lg:border-l lg:p-6"
        >
          <LocationCard
            onAdjust={
              !canPick && displayStatus !== "searching" ? () => setAdjusting(true) : undefined
            }
          />
          {returnTo && (
            <Button asChild className="h-12 rounded-xl text-base shadow-md">
              <Link to={returnTo}>{coords ? t.map.continue : t.map.continueWithout}</Link>
            </Button>
          )}
        </aside>
      </div>
    </>
  );
}
