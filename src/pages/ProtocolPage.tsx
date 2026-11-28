import { Link, Navigate, useParams } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { ProtocolList } from "@/components/emergency/ProtocolList";
import { Button } from "@/components/ui/button";
import { emergencies, isEmergencyType } from "@/data/emergencies";

export function ProtocolPage() {
  const { type } = useParams();
  if (!isEmergencyType(type)) return <Navigate to="/" replace />;
  const emergency = emergencies[type];

  return (
    <>
      <PageHeader title={emergency.protocolTitle} backTo="/" />
      <div className="mx-auto flex w-full max-w-md flex-col gap-8 px-5 py-8 md:max-w-2xl">
        <p className="text-lg text-muted-foreground">Follow these steps while you wait for help.</p>
        <ProtocolList steps={emergency.protocol} />
        <div className="flex flex-col gap-3">
          <Button asChild variant="outline" size="lg">
            <Link to="/map">
              <MapPin />
              View Map
            </Link>
          </Button>
          <Button asChild variant="ghost" size="lg">
            <Link to={`/emergency/${type}/call`}>
              <Phone />
              Call 112 again
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
}
