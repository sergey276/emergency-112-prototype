import { Navigate, useNavigate, useParams } from "react-router-dom";
import { Phone } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { CallWave } from "@/components/emergency/CallWave";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { isEmergencyType } from "@/data/emergencies";

export function CallPage() {
  const { type } = useParams();
  const navigate = useNavigate();
  if (!isEmergencyType(type)) return <Navigate to="/" replace />;

  return (
    <>
      <PageHeader title="Emergency" />
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center gap-6 px-5 py-10">
        <div className="flex size-36 items-center justify-center rounded-full border bg-muted">
          <Phone className="size-14 fill-foreground" />
        </div>
        <h2 className="text-4xl font-bold">Calling 112...</h2>
        <CallWave />
        <Alert>
          <AlertTitle>Stay on the line</AlertTitle>
          <AlertDescription>Say what happened and where you are.</AlertDescription>
        </Alert>
        <Button
          variant="outline"
          size="xl"
          className="mt-auto w-full"
          onClick={() => navigate(`/emergency/${type}/protocol`)}
        >
          <Phone className="fill-foreground" />
          End call
        </Button>
      </div>
    </>
  );
}
