import { Link } from "react-router-dom";
import { ChevronRight, MapPin } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCoords } from "@/data/location";
import { useLocation } from "@/state/LocationContext";

interface LocationCardProps {
  /** Optional link of the chevron (continue to the next step). */
  continueTo?: string;
}

export function LocationCard({ continueTo }: LocationCardProps) {
  const { coords, accuracy } = useLocation();
  const text = coords ? formatCoords(coords) : "—";

  async function copy() {
    await navigator.clipboard?.writeText(text);
    toast.success("Coordinates copied");
  }

  return (
    <Card className="gap-3 py-4 shadow-md">
      <div className="flex items-center gap-4 px-5">
        <MapPin className="size-8 shrink-0 fill-foreground text-background" />
        <div className="flex-1">
          <h2 className="text-xl font-semibold">Your location</h2>
          <p className="text-lg tabular-nums">{text}</p>
        </div>
        {continueTo && (
          <Link to={continueTo} className="p-2">
            <ChevronRight className="size-6" />
          </Link>
        )}
      </div>
      <div className="mx-5 flex items-center justify-between gap-3 border-t pt-3">
        <span className="flex items-center gap-2 text-muted-foreground">
          <span className="size-2.5 rounded-full bg-success" />
          Accuracy ±{accuracy ?? "?"} m · live
        </span>
        <Button variant="outline" onClick={copy}>
          Copy
        </Button>
      </div>
    </Card>
  );
}
