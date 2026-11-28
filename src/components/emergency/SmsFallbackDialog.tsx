import { useState } from "react";
import { MessageSquareText } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Emergency } from "@/data/emergencies";
import { formatCoords } from "@/data/location";
import { useLocation } from "@/state/LocationContext";
import { useReport } from "@/state/ReportContext";

interface SmsFallbackDialogProps {
  emergency: Emergency;
  onSent: () => void;
}

/** Fallback when a voice call fails – a pre-filled emergency SMS the user can edit. */
export function SmsFallbackDialog({ emergency, onSent }: SmsFallbackDialogProps) {
  const { coords, manualAddress } = useLocation();
  const { details } = useReport();
  const [open, setOpen] = useState(false);

  const prefilled = [
    `EMERGENCY: ${emergency.label}.`,
    coords && `GPS: ${formatCoords(coords)}.`,
    manualAddress && `Address: ${manualAddress}.`,
    ...details[emergency.type].map((d) => `${d.text.replace(/[.!?]$/, "")}.`),
    "Please send help.",
  ]
    .filter(Boolean)
    .join(" ");
  const [message, setMessage] = useState(prefilled);

  function send() {
    setOpen(false);
    toast.success("Emergency SMS sent to 112 (simulated)");
    onSent();
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next) setMessage(prefilled);
        setOpen(next);
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline" size="lg" className="w-full">
          <MessageSquareText />
          Send emergency SMS instead
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Emergency SMS to 112</DialogTitle>
          <DialogDescription>
            An SMS often gets through when a call does not. Your location is already included.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-2">
          <Label htmlFor="sms-message">Message</Label>
          <Textarea
            id="sms-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
          />
        </div>
        <DialogFooter>
          <Button size="lg" onClick={send} disabled={!message.trim()}>
            Send SMS
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
