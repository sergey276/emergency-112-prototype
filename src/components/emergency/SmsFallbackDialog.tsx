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
import type { EmergencyType } from "@/data/emergencies";
import { formatCoords } from "@/data/location";
import { useLanguage } from "@/i18n/LanguageContext";
import { useLocation } from "@/state/LocationContext";
import { useReport } from "@/state/ReportContext";

interface SmsFallbackDialogProps {
  type: EmergencyType;
  onSent: () => void;
}

/** Fallback when a voice call fails – a pre-filled emergency SMS the user can edit. */
export function SmsFallbackDialog({ type, onSent }: SmsFallbackDialogProps) {
  const { t } = useLanguage();
  const { coords, manualAddress } = useLocation();
  const { details } = useReport();
  const [open, setOpen] = useState(false);

  const prefilled = [
    t.sms.emergency(t.emergencies[type].label),
    coords && t.sms.gps(formatCoords(coords)),
    manualAddress && t.sms.address(manualAddress),
    ...details[type].map((d) => `${d.text.replace(/[.!?]$/, "")}.`),
    t.sms.help,
  ]
    .filter(Boolean)
    .join(" ");
  const [message, setMessage] = useState(prefilled);

  function send() {
    setOpen(false);
    toast.success(t.sms.sent);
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
        <Button
          variant="outline"
          className="h-[55px] w-full gap-3 rounded-lg border-border-strong text-base shadow-none"
        >
          <MessageSquareText />
          {t.sms.open}
        </Button>
      </DialogTrigger>
      <DialogContent closeLabel={t.close}>
        <DialogHeader>
          <DialogTitle>{t.sms.title}</DialogTitle>
          <DialogDescription>{t.sms.description}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-2">
          <Label htmlFor="sms-message">{t.sms.message}</Label>
          <Textarea
            id="sms-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
          />
        </div>
        <DialogFooter>
          <Button size="lg" onClick={send} disabled={!message.trim()}>
            {t.sms.send}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
