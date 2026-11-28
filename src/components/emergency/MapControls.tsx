import { LocateFixed, Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

interface MapControlsProps {
  zoom: number;
  onZoomChange: (zoom: number) => void;
  onRecenter: () => void;
}

export const MIN_ZOOM = 1;
export const MAX_ZOOM = 3;

export function MapControls({ zoom, onZoomChange, onRecenter }: MapControlsProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col overflow-hidden rounded-lg border bg-background shadow-sm">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-none"
          disabled={zoom >= MAX_ZOOM}
          onClick={() => onZoomChange(Math.min(MAX_ZOOM, zoom + 0.5))}
        >
          <Plus className="size-6" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-none border-t"
          disabled={zoom <= MIN_ZOOM}
          onClick={() => onZoomChange(Math.max(MIN_ZOOM, zoom - 0.5))}
        >
          <Minus className="size-6" />
        </Button>
      </div>
      <Button variant="outline" size="icon" className="shadow-sm" onClick={onRecenter}>
        <LocateFixed className="size-6" />
      </Button>
    </div>
  );
}
