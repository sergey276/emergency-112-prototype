import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { Phone, PhoneOff, RotateCcw, WifiOff } from "lucide-react";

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
  DialogTrigger,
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

function ActiveCall({ type }: { type: EmergencyType }) {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { phase, connectedAt, retry } = useCallSimulation();
  const [smsSent, setSmsSent] = useState(false);
  const now = useNow();
  const protocolPath = `/emergency/${type}/protocol`;

  const title = {
    connecting: t.call.connecting,
    connected: t.call.connected,
    failed: t.call.failed,
  }[phase];

  return (
    <>
      <PageHeader title={t.call.header} hideBack={phase !== "failed"} />
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center gap-6 px-5 py-8">
        <div
          className={cn(
            "flex size-36 items-center justify-center rounded-full border bg-muted",
            phase === "failed" && "border-destructive/40 text-destructive",
          )}
        >
          {phase === "failed" ? (
            <WifiOff className="size-14" aria-hidden="true" />
          ) : (
            <Phone className="size-14 fill-foreground" aria-hidden="true" />
          )}
        </div>

        <div className="text-center" role="status" aria-live="polite">
          <h2 className="text-4xl font-bold">{title}</h2>
          {phase === "connected" && connectedAt && (
            <p className="mt-2 text-xl text-muted-foreground tabular-nums">
              {formatDuration(secondsAgo(connectedAt, now))}
            </p>
          )}
        </div>

        {phase === "failed" ? (
          <>
            <Alert variant="destructive">
              <WifiOff />
              <AlertTitle>{t.call.noSignalTitle}</AlertTitle>
              <AlertDescription>{t.call.noSignalText}</AlertDescription>
            </Alert>
            {smsSent && (
              <Alert>
                <AlertTitle>{t.call.smsSentTitle}</AlertTitle>
                <AlertDescription>{t.call.smsSentText}</AlertDescription>
              </Alert>
            )}
            <div className="mt-auto flex w-full flex-col gap-3">
              <Button size="xl" className="w-full" onClick={retry}>
                <RotateCcw />
                {t.call.retry}
              </Button>
              <SmsFallbackDialog type={type} onSent={() => setSmsSent(true)} />
              <Button asChild variant="ghost" size="lg">
                <Link to={protocolPath}>{t.call.whatNow}</Link>
              </Button>
            </div>
          </>
        ) : (
          <>
            <CallWave active={phase === "connected"} />
            <Alert>
              <AlertTitle>{t.call.stayTitle}</AlertTitle>
              <AlertDescription className="gap-2">
                <p>{t.call.stayText}</p>
                {phase === "connected" && <SharedLocationNote />}
              </AlertDescription>
            </Alert>
            <EndCallButton onConfirm={() => navigate(protocolPath)} />
          </>
        )}

        <p className="text-center text-xs text-muted-foreground">{t.call.disclaimer}</p>
      </div>
    </>
  );
}

/** Ending an emergency call by mistake is costly, so it asks for confirmation. */
function EndCallButton({ onConfirm }: { onConfirm: () => void }) {
  const { t } = useLanguage();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive" size="xl" className="mt-auto w-full">
          <PhoneOff />
          {t.call.end}
        </Button>
      </DialogTrigger>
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
          <Button variant="destructive" size="lg" onClick={onConfirm}>
            {t.call.end}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
