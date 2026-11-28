import { CircleAlert, LoaderCircle, Pencil, TriangleAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { secondsAgo, useNow } from "@/lib/useNow";
import { useLocation } from "@/state/LocationContext";

/**
 * Status of the shared location. Every state has its own text and icon,
 * so the information is not carried by colour alone.
 */
export function LocationStatusBadge({ className }: { className?: string }) {
  const { displayStatus, updatedAt, accuracy } = useLocation();
  const now = useNow();

  const content = {
    searching: (
      <>
        <LoaderCircle className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
        Searching for GPS…
      </>
    ),
    live: (
      <>
        <span className="size-2.5 rounded-full bg-success" aria-hidden="true" />
        LIVE · updated {updatedAt ? secondsAgo(updatedAt, now) : 0} s ago
      </>
    ),
    weak: (
      <>
        <TriangleAlert className="text-warning" aria-hidden="true" />
        Weak GPS · ±{accuracy} m
      </>
    ),
    unavailable: (
      <>
        <CircleAlert className="text-destructive" aria-hidden="true" />
        No GPS signal
      </>
    ),
    manual: (
      <>
        <Pencil aria-hidden="true" />
        Location set manually
      </>
    ),
  }[displayStatus];

  return (
    <Badge variant="outline" className={cn("h-8 px-3 text-sm shadow-sm [&>svg]:size-4", className)}>
      {content}
    </Badge>
  );
}
