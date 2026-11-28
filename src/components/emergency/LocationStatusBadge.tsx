import { CircleAlert, LoaderCircle, Pencil, TriangleAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";
import { secondsAgo, useNow } from "@/lib/useNow";
import { useLocation } from "@/state/LocationContext";

/**
 * Status of the shared location. Every state has its own text and icon,
 * so the information is not carried by colour alone.
 */
export function LocationStatusBadge({ className }: { className?: string }) {
  const { t } = useLanguage();
  const { displayStatus, updatedAt, accuracy } = useLocation();
  const now = useNow();

  const content = {
    searching: (
      <>
        <LoaderCircle className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
        {t.status.searching}
      </>
    ),
    live: (
      <>
        <span className="size-2.5 rounded-full bg-success" aria-hidden="true" />
        {t.status.live(updatedAt ? secondsAgo(updatedAt, now) : 0)}
      </>
    ),
    weak: (
      <>
        <TriangleAlert className="text-warning" aria-hidden="true" />
        {t.status.weak(accuracy)}
      </>
    ),
    unavailable: (
      <>
        <CircleAlert className="text-destructive" aria-hidden="true" />
        {t.status.unavailable}
      </>
    ),
    manual: (
      <>
        <Pencil aria-hidden="true" />
        {t.status.manual}
      </>
    ),
  }[displayStatus];

  return (
    <Badge
      variant="outline"
      className={cn("h-8 px-3 text-sm shadow-sm [&>svg]:size-4", className)}
    >
      {content}
    </Badge>
  );
}
