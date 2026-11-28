import { useId } from "react";
import { Link } from "react-router-dom";
import { CircleAlert, MapPin, TriangleAlert } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocation } from "@/state/LocationContext";

/**
 * Problem state: GPS is weak or unavailable. The call is never blocked –
 * the user gets a way to describe or set the location instead.
 */
export function LocationProblem({ mapLink }: { mapLink: string }) {
  const { displayStatus, accuracy, manualAddress, setManualAddress, refresh } = useLocation();
  const inputId = useId();
  const hintId = useId();

  if (displayStatus !== "weak" && displayStatus !== "unavailable") return null;
  const unavailable = displayStatus === "unavailable";

  return (
    <Alert variant={unavailable ? "destructive" : "warning"}>
      {unavailable ? <CircleAlert /> : <TriangleAlert />}
      <AlertTitle>
        {unavailable ? "We can't find your location" : `Your location is inaccurate (±${accuracy} m)`}
      </AlertTitle>
      <AlertDescription className="gap-3">
        <p>
          You can still call 112. Tell the dispatcher where you are, or add it below so it is
          shared with the call.
        </p>
        <div className="grid w-full gap-2">
          <Label htmlFor={inputId} className="text-foreground">
            Street, building or landmark
          </Label>
          <Input
            id={inputId}
            value={manualAddress}
            onChange={(e) => setManualAddress(e.target.value)}
            placeholder="e.g. Hlavná 25, next to the cathedral"
            aria-describedby={hintId}
            autoComplete="street-address"
          />
          <span id={hintId} className="text-xs text-muted-foreground">
            Shared with the dispatcher together with your call.
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" size="sm">
            <Link to={mapLink}>
              <MapPin />
              Set pin on map
            </Link>
          </Button>
          <Button variant="ghost" size="sm" onClick={refresh}>
            Try GPS again
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  );
}
