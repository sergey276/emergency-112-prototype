import { Navigate, useParams } from "react-router-dom";

import { PageHeader } from "@/components/layout/PageHeader";
import { CallButton } from "@/components/emergency/CallButton";
import { DetailsForm } from "@/components/emergency/DetailsForm";
import { LocationProblem } from "@/components/emergency/LocationProblem";
import { LocationSummary } from "@/components/emergency/LocationSummary";
import { emergencies, isEmergencyType } from "@/data/emergencies";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";
import { OtherEmergencyPage } from "@/pages/OtherEmergencyPage";

/** Figma frames 05 · Fire Emergency and 05 · Accident Emergency (360 × 720). */
export function EmergencyPage() {
  const { type } = useParams();
  const { t } = useLanguage();
  if (!isEmergencyType(type)) return <Navigate to="/" replace />;
  if (type === "other") return <OtherEmergencyPage />;

  const texts = t.emergencies[type];
  const Icon = emergencies[type].icon;
  const mapLink = `/map?for=${type}`;
  // The Fire frame uses a light, left-set question; the Accident frame a bold, centred one.
  const isFire = type === "fire";

  return (
    <>
      <PageHeader title={texts.screenTitle} variant="detail" />
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
        <section aria-labelledby="emergency-question" className="flex flex-col px-6">
          <div className="mx-auto mt-[39px] flex size-[127px] items-center justify-center rounded-full border bg-muted">
            <Icon className="size-11 stroke-[1.25]" />
          </div>
          <div
            className={cn("min-h-[175px]", isFire ? "pt-[25px] pl-12" : "pt-[18px] text-center")}
          >
            <h2
              id="emergency-question"
              className={cn(
                isFire
                  ? "max-w-[200px] text-[34px] leading-[44px] font-normal"
                  : "text-[28px] leading-[34px] font-bold",
              )}
            >
              {texts.question}
            </h2>
            {texts.subtitle && (
              <p className="mx-auto mt-1.5 max-w-[200px] text-lg leading-[29px] text-muted-foreground">
                {texts.subtitle}
              </p>
            )}
          </div>
          <CallButton type={type} />
          <div role="note" className="mt-[11px] rounded-lg border px-4 py-2.5">
            <p className="text-[13px] font-semibold">{t.emergency.whatNowTitle}</p>
            <p className="text-[13px] text-muted-foreground">{t.emergency.whatNowText}</p>
          </div>
          <div className="mt-[11px] flex flex-col gap-[11px]">
            <LocationSummary mapLink={mapLink} />
            <LocationProblem mapLink={mapLink} />
          </div>
        </section>
        <DetailsForm type={type} className="mt-[18px] flex-1 md:mb-6 md:rounded-xl" />
      </div>
    </>
  );
}
