import { Link } from "react-router-dom";
import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { EmergencyType } from "@/data/emergencies";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

interface CallButtonProps {
  type: EmergencyType;
  /** `solid` – Fire / Accident (black, 55 px), `outline` – Other emergency (51 px). */
  variant?: "solid" | "outline";
  className?: string;
}

export function CallButton({ type, variant = "solid", className }: CallButtonProps) {
  const { t } = useLanguage();
  const outline = variant === "outline";

  return (
    <Button
      asChild
      size="xl"
      variant={outline ? "outline" : "default"}
      className={cn(
        "w-full gap-3",
        outline && "h-[51px] text-lg font-normal shadow-none [&_svg:not([class*='size-'])]:size-5",
        className,
      )}
    >
      <Link to={`/emergency/${type}/call`}>
        <Phone className="stroke-[1.5]" aria-hidden="true" />
        {t.callButton}
      </Link>
    </Button>
  );
}
