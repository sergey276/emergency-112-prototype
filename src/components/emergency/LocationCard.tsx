import { ChevronRight, MapPin, RotateCcw } from "lucide-react";
import { toast } from "sonner";

import { LocationStatusText } from "@/components/emergency/LocationStatusText";
import { Button } from "@/components/ui/button";
import { formatCoords } from "@/data/location";
import { useLanguage } from "@/i18n/LanguageContext";
import { useLocation } from "@/state/LocationContext";

interface LocationCardProps {
  /** The chevron of the card starts moving the pin. */
  onAdjust?: () => void;
}

/** "Your location" card from Figma frame 03 · Map. */
export function LocationCard({ onAdjust }: LocationCardProps) {
  const { t } = useLanguage();
  const { coords, displayStatus, resetToGps } = useLocation();
  const text = coords ? formatCoords(coords) : t.location.locationUnknown;

  async function copy() {
    if (!coords) return;
    await navigator.clipboard?.writeText(text);
    toast.success(t.location.copied);
  }

  return (
    <div className="rounded-[14px] border bg-background shadow-md">
      <div className="flex h-[72px] items-center gap-[18px] pr-2 pl-5">
        <MapPin className="size-[26px] shrink-0 fill-foreground stroke-[1.5] [&_circle]:fill-background [&_circle]:stroke-background" />
        <div className="min-w-0 flex-1">
          <h2 className="text-lg leading-6 font-medium">{t.location.yourLocation}</h2>
          <p className="text-[15.5px] leading-5 tabular-nums">{text}</p>
        </div>
        {onAdjust && (
          <Button
            variant="ghost"
            size="icon"
            aria-label={t.location.adjustPin}
            onClick={onAdjust}
            className="shrink-0"
          >
            <ChevronRight className="size-6 stroke-[1.75]" />
          </Button>
        )}
      </div>
      <div className="mx-4 flex h-[50px] items-center justify-between gap-2 border-t">
        <LocationStatusText className="min-w-0 pl-1" />
        <div className="flex shrink-0 gap-1.5">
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
    </div>
  );
}
