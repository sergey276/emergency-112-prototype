import { Link, Navigate, useParams } from "react-router-dom";
import { Phone } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { DetailsForm } from "@/components/emergency/DetailsForm";
import { LocationProblem } from "@/components/emergency/LocationProblem";
import { LocationSummary } from "@/components/emergency/LocationSummary";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { emergencies, isEmergencyType } from "@/data/emergencies";
import { OtherEmergencyPage } from "@/pages/OtherEmergencyPage";

export function EmergencyPage() {
  const { type } = useParams();
  if (!isEmergencyType(type)) return <Navigate to="/" replace />;
  if (type === "other") return <OtherEmergencyPage />;

  const emergency = emergencies[type];
  const Icon = emergency.icon;

  return (
    <>
      <PageHeader title={emergency.screenTitle} />
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col gap-5 px-5 py-8">
        <div className="mx-auto flex size-36 items-center justify-center rounded-full border bg-muted">
          <Icon className="size-16 stroke-[1.25]" />
        </div>
        <div className="text-center">
          <h2 className="text-4xl font-bold">{emergency.question}</h2>
          {emergency.subtitle && (
            <p className="mt-3 text-2xl text-muted-foreground">{emergency.subtitle}</p>
          )}
        </div>
        <Button asChild size="xl">
          <Link to={`/emergency/${type}/call`}>
            <Phone />
            Call 112
          </Link>
        </Button>
        <LocationSummary mapLink={`/map?for=${type}`} />
        <LocationProblem mapLink={`/map?for=${type}`} />
        <Alert>
          <AlertTitle>What now?</AlertTitle>
          <AlertDescription>Stay safe. The dispatcher will guide you.</AlertDescription>
        </Alert>
      </div>
      <DetailsForm />
    </>
  );
}
