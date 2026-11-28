import { Link } from "react-router-dom";
import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { EmergencyType } from "@/data/emergencies";

/** The single primary action of every emergency screen – same look everywhere. */
export function CallButton({ type }: { type: EmergencyType }) {
  return (
    <Button asChild size="xl" className="w-full">
      <Link to={`/emergency/${type}/call`}>
        <Phone aria-hidden="true" />
        Call 112
      </Link>
    </Button>
  );
}
