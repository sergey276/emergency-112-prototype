import { useState } from "react";
import { MapPin, RefreshCw } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { CallButton } from "@/components/emergency/CallButton";
import { DetailsForm } from "@/components/emergency/DetailsForm";
import { LocationProblem } from "@/components/emergency/LocationProblem";
import { LocationStatusBadge } from "@/components/emergency/LocationStatusBadge";
import { RecenterButton, ZoomControls } from "@/components/emergency/MapControls";
import { SimulatedMap } from "@/components/emergency/SimulatedMap";
import { formatCoords } from "@/data/location";
import { useLanguage } from "@/i18n/LanguageContext";
import { useLocation } from "@/state/LocationContext";

/** Figma frame 06 · Emergency – "Help us find you" (360 × 720). */
export function OtherEmergencyPage() {
  const { t } = useLanguage();
  const texts = t.emergencies.other;
  const { coords, accuracy, displayStatus, hasProblem, setManualCoords, refresh } = useLocation();
  const [zoom, setZoom] = useState(1);

  return (
    <>
      <PageHeader title={texts.screenTitle} variant="centerPlain" />
      <div className="mx-auto flex w-full max-w-md flex-col px-6 pb-6">
        <h2 className="mt-[13px] text-[28px] leading-[34px] font-bold">{texts.question}</h2>
        <p className="mt-[7px] max-w-[270px] text-[14.5px] leading-5 text-muted-foreground">
          {texts.subtitle}
        </p>

        <SimulatedMap
          coords={coords}
          accuracy={displayStatus === "manual" ? null : accuracy}
          zoom={zoom}
          onPick={hasProblem ? setManualCoords : undefined}
          className="mt-[18px] h-[230px] rounded-[14px] border"
        >
          <ZoomControls
            zoom={zoom}
            onZoomChange={setZoom}
            size="small"
            className="absolute top-[9px] left-2"
          />
          <LocationStatusBadge
            short
            className="absolute top-3 left-[46px] h-[21px] px-2 text-[11.5px]"
          />
          <RecenterButton
            onClick={() => setZoom(1)}
            shape="round"
            className="absolute top-[9px] right-[9px]"
          />
        </SimulatedMap>

        <div className="mt-3.5 flex h-16 items-center gap-4 rounded-lg border bg-muted pr-2 pl-[18px]">
          <MapPin className="size-[18px] shrink-0 stroke-[1.75]" />
          <div className="min-w-0 flex-1">
            <p className="text-xs text-muted-foreground">
              {displayStatus === "manual"
                ? t.location.setManuallyLabel
                : t.location.gpsCoords(accuracy)}
            </p>
            <p className="text-[15.5px] leading-5 font-medium tabular-nums">
              {coords ? formatCoords(coords) : t.location.unknown}
            </p>
          </div>
          <button
            type="button"
            onClick={refresh}
            className="flex w-[72px] shrink-0 flex-col items-center gap-0.5 rounded-md py-1 text-center text-[11.5px] leading-tight text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <RefreshCw className="size-[18px] stroke-[1.75] text-foreground" aria-hidden="true" />
            {t.location.refresh}
          </button>
        </div>

        {/* Problem scenario only (?gps=weak | unavailable). */}
        <LocationProblem mapLink="/map?for=other" className="mt-3.5" />

        <DetailsForm type="other" variant="card" className="mt-[17px]" />

        <CallButton type="other" variant="outline" className="mt-[26px]" />
      </div>
    </>
  );
}
