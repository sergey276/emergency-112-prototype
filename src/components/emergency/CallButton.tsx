import { Link } from "react-router-dom";
import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { EmergencyType } from "@/data/emergencies";
import { useLanguage } from "@/i18n/LanguageContext";

/** The single primary action of every emergency screen – same look everywhere. */
export function CallButton({ type }: { type: EmergencyType }) {
  const { t } = useLanguage();

  return (
    <Button asChild size="xl" className="w-full">
      <Link to={`/emergency/${type}/call`}>
        <Phone aria-hidden="true" />
        {t.callButton}
      </Link>
    </Button>
  );
}
