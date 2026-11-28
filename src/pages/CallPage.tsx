import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { Phone, RotateCcw, WifiOff } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { CallWave } from "@/components/emergency/CallWave";
import { SharedLocationNote } from "@/components/emergency/SharedLocationNote";
import { SmsFallbackDialog } from "@/components/emergency/SmsFallbackDialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { isEmergencyType, type EmergencyType } from "@/data/emergencies";
import { useLanguage } from "@/i18n/LanguageContext";
import { formatDuration, useCallSimulation } from "@/lib/useCallSimulation";
import { secondsAgo, useNow } from "@/lib/useNow";
import { cn } from "@/lib/utils";

export function CallPage() {
  const { type } = useParams();
  if (!isEmergencyType(type)) return <Navigate to="/" replace />;
  return <ActiveCall key={type} type={type} />;
}

/** Figma frame 07 · Emergency – "Calling 112…" (360 × 720). */
function ActiveCall({ type }: { type: EmergencyType }) {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { phase, connectedAt, retry } = useCallSimulation();
  const [smsSent, setSmsSent] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const now = useNow();
  const protocolPath = `/emergency/${type}/protocol`;
  const failed = phase === "failed";

  const title = {
    connecting: t.call.connecting,
    connected: t.call.connected,
    failed: t.call.failed,
  }[phase];

  return (
    <>
      {/* Leaving an active call by the back arrow asks first, like "End call". */}
      <PageHeader
        title={t.call.header}
        variant="center"
        onBack={failed ? undefined : () => setConfirmEnd(true)}
      />
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-6 pb-6">
        <div
          className={cn(
            "mt-[59px] flex size-[127px] items-center justify-center rounded-full border bg-muted",
            failed && "border-destructive/40 text-destructive",
          )}
        >
          {failed ? (
            <WifiOff className="size-12 stroke-[1.5]" aria-hidden="true" />
          ) : (
            <Phone className="size-12 fill-foreground stroke-0" aria-hidden="true" />
          )}
        </div>

        <div className="mt-4 text-center" role="status" aria-live="polite">
          <h2 className="text-[28px] leading-[34px] font-bold">{title}</h2>
          {phase === "connected" && connectedAt && (
            <p className="mt-1 text-[15px] text-muted-foreground tabular-nums">
              {formatDuration(secondsAgo(connectedAt, now))}
            </p>
          )}
        </div>

        {failed ? (
          <>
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
          </>
        ) : (
          <>
            <CallWave
              active={phase === "connected"}
              className={phase === "connected" ? "mt-[46px]" : "mt-[70px]"}
            />
            <div role="note" className="mt-[13px] w-full rounded-lg border px-4 py-2">
              <p className="text-[12.5px] font-semibold">{t.call.stayTitle}</p>
              <p className="text-[13px] text-muted-foreground">{t.call.stayText}</p>
              {phase === "connected" && <SharedLocationNote />}
            </div>
            <Button
              variant="outline"
              onClick={() => setConfirmEnd(true)}
              className="mt-[71px] h-[59px] w-full gap-3 rounded-lg border-border-strong text-[22px] font-medium shadow-none"
            >
              <Phone className="size-[22px] fill-foreground stroke-0" />
              {t.call.end}
            </Button>
          </>
        )}

        <p className="mt-4 text-center text-xs text-muted-foreground">{t.call.disclaimer}</p>
      </div>

      <Dialog open={confirmEnd} onOpenChange={setConfirmEnd}>
        <DialogContent closeLabel={t.close}>
          <DialogHeader>
            <DialogTitle>{t.call.endConfirmTitle}</DialogTitle>
            <DialogDescription>{t.call.endConfirmText}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" size="lg">
                {t.call.stay}
              </Button>
            </DialogClose>
            <Button variant="destructive" size="lg" onClick={() => navigate(protocolPath)}>
              {t.call.end}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
