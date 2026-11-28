import { LocateFixed, Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

interface ZoomControlsProps {
  zoom: number;
  onZoomChange: (zoom: number) => void;
  /** `large` – Map screen (43 px), `small` – map preview on Other emergency (29 px). */
  size?: "large" | "small";
  className?: string;
}

export const MIN_ZOOM = 1;
export const MAX_ZOOM = 3;

export function ZoomControls({ zoom, onZoomChange, size = "large", className }: ZoomControlsProps) {
  const { t } = useLanguage();
  const button =
    size === "large" ? "h-[43.5px] w-[43px] [&_svg]:size-6" : "h-[28.5px] w-[29px] [&_svg]:size-4";

  return (
    <div
      role="group"
      aria-label={t.map.controls}
      className={cn(
        "flex flex-col overflow-hidden border bg-background shadow-sm",
        size === "large" ? "rounded-[10px]" : "rounded-md",
        className,
      )}
    >
      <Button
        variant="ghost"
        className={cn("rounded-none p-0", button)}
        aria-label={t.map.zoomIn}
        disabled={zoom >= MAX_ZOOM}
        onClick={() => onZoomChange(Math.min(MAX_ZOOM, zoom + 0.5))}
      >
        <Plus className="stroke-[1.5]" />
      </Button>
      <Button
        variant="ghost"
        className={cn("rounded-none border-t p-0", button)}
        aria-label={t.map.zoomOut}
        disabled={zoom <= MIN_ZOOM}
        onClick={() => onZoomChange(Math.max(MIN_ZOOM, zoom - 0.5))}
      >
        <Minus className="stroke-[1.5]" />
      </Button>
    </div>
  );
}

interface RecenterButtonProps {
  onClick: () => void;
  /** `square` – Map screen, `round` – map preview on Other emergency. */
  shape?: "square" | "round";
  className?: string;
}

export function RecenterButton({ onClick, shape = "square", className }: RecenterButtonProps) {
  const { t } = useLanguage();

  return (
    <Button
      variant="outline"
      aria-label={t.map.center}
      onClick={onClick}
      className={cn(
        "p-0 shadow-sm",
        shape === "square"
          ? "size-[43px] rounded-[10px] [&_svg]:size-6"
          : "size-[33px] rounded-full [&_svg]:size-5",
        className,
      )}
    >
      <LocateFixed className="stroke-[1.75]" />
    </Button>
  );
}
