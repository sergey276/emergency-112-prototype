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
import { emergencies, isEmergencyType } from "@/data/emergencies";
import { formatDuration, useCallSimulation } from "@/lib/useCallSimulation";
import { secondsAgo, useNow } from "@/lib/useNow";
import { cn } from "@/lib/utils";

export function CallPage() {
  const { type } = useParams();
  if (!isEmergencyType(type)) return <Navigate to="/" replace />;
  return <ActiveCall key={type} type={type} />;
}

function ActiveCall({ type }: { type: keyof typeof emergencies }) {
  const emergency = emergencies[type];
  const navigate = useNavigate();
  const { phase, connectedAt, retry } = useCallSimulation();
  const [smsSent, setSmsSent] = useState(false);
  const now = useNow();
  const protocolPath = `/emergency/${type}/protocol`;

  const title = {
    connecting: "Calling 112…",
    connected: "Connected to 112",
    failed: "Call failed",
  }[phase];

  return (
    <>
      <PageHeader title="Emergency" hideBack={phase !== "failed"} />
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
              <AlertTitle>No network signal</AlertTitle>
              <AlertDescription>
                The call could not be connected. Try again, send an SMS, or move to an open space
                and call from any phone – 112 works without a SIM card.
              </AlertDescription>
            </Alert>
            {smsSent ? (
              <Alert>
                <AlertTitle>SMS sent</AlertTitle>
                <AlertDescription>
                  Keep your phone on – the dispatcher may call or text you back.
                </AlertDescription>
              </Alert>
            ) : null}
            <div className="mt-auto flex w-full flex-col gap-3">
              <Button size="xl" className="w-full" onClick={retry}>
                <RotateCcw />
                Try calling again
              </Button>
              <SmsFallbackDialog emergency={emergency} onSent={() => setSmsSent(true)} />
              <Button asChild variant="ghost" size="lg">
                <Link to={protocolPath}>What should I do now?</Link>
              </Button>
            </div>
          </>
        ) : (
          <>
            <CallWave active={phase === "connected"} />
            <Alert>
              <AlertTitle>Stay on the line</AlertTitle>
              <AlertDescription className="gap-2">
                <p>Say what happened and where you are.</p>
                {phase === "connected" && <SharedLocationNote />}
              </AlertDescription>
            </Alert>
            <EndCallButton onConfirm={() => navigate(protocolPath)} />
          </>
        )}

        <p className="text-center text-xs text-muted-foreground">
          Prototype – no real call is made.
        </p>
      </div>
    </>
  );
}

/** Ending an emergency call by mistake is costly, so it asks for confirmation. */
function EndCallButton({ onConfirm }: { onConfirm: () => void }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive" size="xl" className="mt-auto w-full">
          <PhoneOff />
          End call
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>End the call with 112?</DialogTitle>
          <DialogDescription>
            Only hang up when the dispatcher tells you to.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" size="lg">
              Stay on the line
            </Button>
          </DialogClose>
          <Button variant="destructive" size="lg" onClick={onConfirm}>
            End call
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
