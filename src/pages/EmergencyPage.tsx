import { Navigate, useParams } from "react-router-dom";

import { PageHeader } from "@/components/layout/PageHeader";
import { CallButton } from "@/components/emergency/CallButton";
import { DetailsForm } from "@/components/emergency/DetailsForm";
import { LocationProblem } from "@/components/emergency/LocationProblem";
import { LocationSummary } from "@/components/emergency/LocationSummary";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { emergencies, isEmergencyType } from "@/data/emergencies";
import { useLanguage } from "@/i18n/LanguageContext";
import { OtherEmergencyPage } from "@/pages/OtherEmergencyPage";

export function EmergencyPage() {
  const { type } = useParams();
  const { t } = useLanguage();
  if (!isEmergencyType(type)) return <Navigate to="/" replace />;
  if (type === "other") return <OtherEmergencyPage />;

  const texts = t.emergencies[type];
  const Icon = emergencies[type].icon;
  const mapLink = `/map?for=${type}`;

  return (
    <>
      <PageHeader title={texts.screenTitle} />
      <div className="mx-auto grid w-full max-w-md flex-1 grid-cols-1 content-start gap-5 px-5 py-8 lg:max-w-5xl lg:grid-cols-2 lg:gap-x-12">
        <section aria-labelledby="emergency-question" className="flex flex-col gap-5">
          <div className="mx-auto flex size-36 items-center justify-center rounded-full border bg-muted">
            <Icon className="size-16 stroke-[1.25]" />
          </div>
          <div className="text-center">
            <h2 id="emergency-question" className="text-4xl font-bold">
              {texts.question}
            </h2>
            {texts.subtitle && (
              <p className="mt-3 text-2xl text-muted-foreground">{texts.subtitle}</p>
            )}
          </div>
          <CallButton type={type} />
          <Alert>
            <AlertTitle>{t.emergency.whatNowTitle}</AlertTitle>
            <AlertDescription>{t.emergency.whatNowText}</AlertDescription>
          </Alert>
        </section>
        <section aria-label={t.emergency.detailsSection} className="flex flex-col gap-5">
          <LocationSummary mapLink={mapLink} />
          <LocationProblem mapLink={mapLink} />
          <DetailsForm type={type} />
        </section>
      </div>
    </>
  );
}
