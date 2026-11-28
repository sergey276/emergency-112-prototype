import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { Phone, RotateCcw, WifiOff } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { CallWave } from "@/components/emergency/CallWave";
import { SmsFallbackDialog } from "@/components/emergency/SmsFallbackDialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { isEmergencyType, type EmergencyType } from "@/data/emergencies";
import { useLanguage } from "@/i18n/LanguageContext";
import { useCallSimulation } from "@/lib/useCallSimulation";

export function CallPage() {
  const { type } = useParams();
  if (!isEmergencyType(type)) return <Navigate to="/" replace />;
  return <ActiveCall key={type} type={type} />;
}

/** Figma frame 07 · Emergency – "Calling 112..." (360 × 720). */
function ActiveCall({ type }: { type: EmergencyType }) {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { phase, retry } = useCallSimulation();
  const [smsSent, setSmsSent] = useState(false);
  const protocolPath = `/emergency/${type}/protocol`;

  // Problem scenario only (?call=fails): the call cannot be connected.
  if (phase === "failed") {
    return (
      <>
        <PageHeader title={t.call.header} variant="center" />
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-6 pb-6">
          <div className="mt-[59px] flex size-[127px] items-center justify-center rounded-full border border-destructive/40 bg-muted text-destructive">
            <WifiOff className="size-12 stroke-[1.5]" aria-hidden="true" />
          </div>
          <div role="status" className="mt-4">
            <h2 className="text-[28px] leading-[34px] font-bold">{t.call.failed}</h2>
          </div>
          <Alert variant="destructive" className="mt-8 text-[13px]">
            <WifiOff />
            <AlertTitle>{t.call.noSignalTitle}</AlertTitle>
            <AlertDescription>{t.call.noSignalText}</AlertDescription>
          </Alert>
          {smsSent && (
            <Alert className="mt-3 text-[13px]">
              <AlertTitle>{t.call.smsSentTitle}</AlertTitle>
              <AlertDescription>{t.call.smsSentText}</AlertDescription>
            </Alert>
          )}
          <div className="mt-auto flex w-full flex-col gap-3 pt-8">
            <Button size="xl" className="w-full gap-3" onClick={retry}>
              <RotateCcw className="stroke-[1.75]" />
              {t.call.retry}
            </Button>
            <SmsFallbackDialog type={type} onSent={() => setSmsSent(true)} />
            <Button asChild variant="ghost" className="h-11 text-[15px]">
              <Link to={protocolPath}>{t.call.whatNow}</Link>
            </Button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader title={t.call.header} variant="center" />
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-6 pb-6">
        <div className="mt-[59px] flex size-[127px] items-center justify-center rounded-full border bg-muted">
          <Phone className="size-12 fill-foreground stroke-0" aria-hidden="true" />
        </div>
        <div role="status" className="mt-4">
          <h2 className="text-[28px] leading-[34px] font-bold">{t.call.connecting}</h2>
        </div>
        <CallWave className="mt-[70px]" />
        <div role="note" className="mt-[13px] w-full rounded-lg border px-4 py-2">
          <p className="text-[12.5px] font-semibold">{t.call.stayTitle}</p>
          <p className="text-[13px] text-muted-foreground">{t.call.stayText}</p>
        </div>
        <Button
          variant="outline"
          onClick={() => navigate(protocolPath)}
          className="mt-[71px] h-[59px] w-full gap-3 rounded-lg border-border-strong text-[22px] font-medium shadow-none"
        >
          <Phone className="size-[22px] fill-foreground stroke-0" />
          {t.call.end}
        </Button>
      </div>
    </>
  );
}
