import { Link } from "react-router-dom";
import { ChevronRight, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface EmergencyOptionCardProps {
  to: string;
  label: string;
  description?: string;
  icon: LucideIcon;
  /** `large` = primary emergency type, `compact` = secondary row ("Other emergency"). */
  size?: "large" | "compact";
}

export function EmergencyOptionCard({
  to,
  label,
  description,
  icon: Icon,
  size = "large",
}: EmergencyOptionCardProps) {
  const large = size === "large";

  return (
    <Link
      to={to}
      className={cn(
        "group flex h-full items-center gap-5 rounded-xl border transition-colors outline-none hover:border-foreground/40 focus-visible:ring-[3px] focus-visible:ring-ring/50",
        large ? "min-h-36 bg-muted px-6 py-6" : "min-h-14 bg-background px-5 py-3",
      )}
    >
      <Icon className={cn("shrink-0", large ? "size-14 stroke-[1.25]" : "size-6")} />
      <span className="flex flex-1 flex-col gap-1">
        <span className={cn(large ? "text-3xl font-medium" : "text-lg font-medium")}>{label}</span>
        {description && (
          <span className={cn("text-muted-foreground", large ? "text-lg" : "text-sm")}>
            {description}
          </span>
        )}
      </span>
      <ChevronRight className="size-6 shrink-0" />
    </Link>
  );
}
