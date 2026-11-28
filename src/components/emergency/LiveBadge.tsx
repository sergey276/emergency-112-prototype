import { Badge } from "@/components/ui/badge";
import { secondsAgo, useNow } from "@/lib/useNow";
import { useLocation } from "@/state/LocationContext";

export function LiveBadge({ compact = false }: { compact?: boolean }) {
  const { updatedAt } = useLocation();
  const now = useNow();
  const ago = updatedAt ? secondsAgo(updatedAt, now) : 0;

  return (
    <Badge variant="outline" className="h-8 px-3 text-sm shadow-sm">
      <span className="size-2.5 rounded-full bg-success" />
      LIVE · {compact ? "" : "updated "}
      {ago} s ago
    </Badge>
  );
}
