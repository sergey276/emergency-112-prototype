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
import { formatCoords } from "@/data/location";
import { useLanguage } from "@/i18n/LanguageContext";
import { useLocation } from "@/state/LocationContext";

export function OtherEmergencyPage() {
  const { t } = useLanguage();
  const texts = t.emergencies.other;
  const { coords, accuracy, displayStatus, hasProblem, setManualCoords, refresh } = useLocation();
  const [zoom, setZoom] = useState(1);

  return (
    <>
      <PageHeader title={texts.screenTitle} />
      <div className="mx-auto grid w-full max-w-md grid-cols-1 content-start gap-5 px-5 py-6 lg:max-w-5xl lg:grid-cols-2 lg:gap-x-12">
        <section aria-labelledby="other-question" className="flex flex-col gap-5">
          <div>
            <h2 id="other-question" className="text-4xl font-bold">
              {texts.question}
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">{texts.subtitle}</p>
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
        </section>

        <section aria-label={t.emergency.detailsSection} className="flex flex-col gap-5">
          <div className="flex items-center gap-4 rounded-xl border bg-muted p-4">
            <MapPin className="size-6 shrink-0" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">
                {displayStatus === "manual"
                  ? t.location.setManuallyLabel
                  : t.location.gpsCoords(accuracy)}
              </p>
              <p className="text-lg font-medium tabular-nums">
                {coords ? formatCoords(coords) : t.location.unknown}
              </p>
            </div>
            <Button variant="ghost" onClick={refresh}>
              <RefreshCw />
              {t.location.refresh}
            </Button>
          </div>

          <LocationProblem mapLink="/map?for=other" />

          <DetailsForm type="other" label={t.details.otherLabel} hint={t.details.otherHint} />
        </section>
      </div>
    </>
  );
}
