import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, MapPin, RotateCcw } from "lucide-react";

import { LocationStatusText } from "@/components/emergency/LocationStatusText";
import { Button } from "@/components/ui/button";
import { formatCoords } from "@/data/location";
import { useLanguage } from "@/i18n/LanguageContext";
import { useLocation } from "@/state/LocationContext";

interface LocationCardProps {
  /** Where the chevron leads (the chosen emergency screen). */
  continueTo?: string;
}

/** "Your location" card from Figma frame 03 · Map. */
export function LocationCard({ continueTo }: LocationCardProps) {
  const { t } = useLanguage();
  const { coords, displayStatus, resetToGps } = useLocation();
  const [announcement, setAnnouncement] = useState("");
  const text = coords ? formatCoords(coords) : t.location.locationUnknown;

  async function copy() {
    if (!coords) return;
    await navigator.clipboard?.writeText(text);
    setAnnouncement(t.location.copied);
  }

  const chevron = <ChevronRight className="size-6 stroke-[1.75]" />;

  return (
    <div className="rounded-[14px] border bg-background shadow-md">
      <div className="flex h-[72px] items-center gap-[18px] pr-2 pl-5">
        <MapPin className="size-[26px] shrink-0 fill-foreground stroke-[1.5] [&_circle]:fill-background [&_circle]:stroke-background" />
        <div className="min-w-0 flex-1">
          <h2 className="text-lg leading-6 font-medium">{t.location.yourLocation}</h2>
          <p className="text-[15.5px] leading-5 tabular-nums">{text}</p>
        </div>
        {continueTo ? (
          <Link
            to={continueTo}
            aria-label={t.map.continue}
            className="flex size-11 shrink-0 items-center justify-center rounded-md outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            {chevron}
          </Link>
        ) : (
          <span className="flex size-11 shrink-0 items-center justify-center" aria-hidden="true">
            {chevron}
          </span>
        )}
      </div>
      <div className="mx-4 flex h-[50px] items-center justify-between gap-2 border-t">
        <LocationStatusText className="min-w-0 pl-1" />
        <div className="flex shrink-0 gap-1.5">
          {/* Problem scenario only: return from a hand-placed pin to GPS. */}
          {displayStatus === "manual" && (
            <Button variant="ghost" onClick={resetToGps} className="h-[34px] px-2 text-[13px]">
              <RotateCcw />
              {t.location.useGps}
            </Button>
          )}
          <Button
            variant="outline"
            onClick={copy}
            disabled={!coords}
            aria-label={t.location.copyLabel}
            className="h-[34px] w-[79px] rounded-[10px] text-[13px] shadow-none"
          >
            {t.location.copy}
          </Button>
        </div>
      </div>
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}
