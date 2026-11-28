import { Link } from "react-router-dom";
import { ChevronRight, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface EmergencyOptionCardProps {
  to: string;
  label: string;
  description?: string;
  icon: LucideIcon;
  /** `large` = Fire / Accident card, `compact` = "Other emergency" row (Figma frame 02 · Home). */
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
        "flex items-center outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50",
        large
          ? "h-[165px] gap-[22px] rounded-xl border bg-muted pr-3.5 pl-[26px] hover:border-foreground/40"
          : "h-[47px] gap-3.5 rounded-lg border border-border-strong bg-background pr-3.5 pl-[15px] hover:bg-muted",
      )}
    >
      <Icon className={cn("shrink-0", large ? "size-11 stroke-[1.25]" : "size-5 stroke-[1.75]")} />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className={large ? "text-2xl leading-7 font-medium" : "text-[17px]"}>{label}</span>
        {large && description && (
          <span className="mt-1.5 text-[17px] leading-[23px] text-muted-foreground">
            {description}
          </span>
        )}
      </span>
      <ChevronRight className="size-6 shrink-0 stroke-[1.75]" />
    </Link>
  );
}
