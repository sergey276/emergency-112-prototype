import { CircleAlert, LoaderCircle, Pencil, TriangleAlert } from "lucide-react";

import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";
import { useLocation } from "@/state/LocationContext";

/**
 * Inline status line from the Figma location card ("● Accuracy ±5 m · live").
 * Problem states get their own icon and text, not just a different colour.
 */
export function LocationStatusText({ className }: { className?: string }) {
  const { t } = useLanguage();
  const { displayStatus, accuracy } = useLocation();

  const content = {
    searching: (
      <>
        <LoaderCircle className="size-3.5 animate-spin motion-reduce:animate-none" />
        {t.status.searching}
      </>
    ),
    live: (
      <>
        <span className="size-2 rounded-full bg-success" />
        {t.location.accuracy(accuracy ?? 0)}
      </>
    ),
    weak: (
      <>
        <TriangleAlert className="size-3.5 text-warning" />
        {t.status.weak(accuracy)}
      </>
    ),
    unavailable: (
      <>
        <CircleAlert className="size-3.5 text-destructive" />
        {t.status.unavailable}
      </>
    ),
    manual: (
      <>
        <Pencil className="size-3.5" />
        {t.status.manual}
      </>
    ),
  }[displayStatus];

  return (
    <span className={cn("flex items-center gap-2 text-[13px] text-muted-foreground", className)}>
      {content}
    </span>
  );
}
