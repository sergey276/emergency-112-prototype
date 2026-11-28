import { useId } from "react";
import { Link } from "react-router-dom";
import { CircleAlert, MapPin, TriangleAlert } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";
import { useLocation } from "@/state/LocationContext";

/**
 * Problem state: GPS is weak or unavailable. The call is never blocked –
 * the user gets a way to describe or set the location instead.
 */
export function LocationProblem({ mapLink, className }: { mapLink: string; className?: string }) {
  const { t } = useLanguage();
  const { displayStatus, accuracy, manualAddress, setManualAddress, refresh } = useLocation();
  const inputId = useId();
  const hintId = useId();

  if (displayStatus !== "weak" && displayStatus !== "unavailable") return null;
  const unavailable = displayStatus === "unavailable";

  return (
    <Alert
      variant={unavailable ? "destructive" : "warning"}
      className={cn("text-[13px]", className)}
    >
      {unavailable ? <CircleAlert /> : <TriangleAlert />}
      <AlertTitle>
        {unavailable ? t.problem.unavailableTitle : t.problem.weakTitle(accuracy)}
      </AlertTitle>
      <AlertDescription className="gap-3">
        <p>{t.problem.text}</p>
        <div className="grid w-full gap-2">
          <Label htmlFor={inputId} className="text-foreground">
            {t.problem.addressLabel}
          </Label>
          <Input
            id={inputId}
            value={manualAddress}
            onChange={(e) => setManualAddress(e.target.value)}
            placeholder={t.problem.addressPlaceholder}
            aria-describedby={hintId}
            autoComplete="street-address"
          />
          <span id={hintId} className="text-xs text-muted-foreground">
            {t.problem.addressHint}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline">
            <Link to={mapLink}>
              <MapPin />
              {t.problem.setPin}
            </Link>
          </Button>
          <Button variant="ghost" onClick={refresh}>
            {t.problem.retryGps}
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  );
}
