import { Link, Navigate, useParams } from "react-router-dom";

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
      <div className="mx-auto flex w-full max-w-md flex-col gap-10 px-5 py-10">
        <ProtocolList steps={emergency.protocol} />
        <Button asChild variant="outline" size="lg" className="mx-auto w-56 rounded-full border-foreground">
          <Link to="/map">View Map</Link>
        </Button>
      </div>
    </>
  );
}
