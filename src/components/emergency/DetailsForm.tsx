import { useId, useState, type FormEvent } from "react";
import { CircleCheck, Info, Send } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { EmergencyType } from "@/data/emergencies";
import { useReport } from "@/state/ReportContext";

const timeFormat = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });

interface DetailsFormProps {
  type: EmergencyType;
  label?: string;
  hint?: string;
}

/** Optional written details for the dispatcher – with validation and a clear "sent" state. */
export function DetailsForm({
  type,
  label = "Describe the problem",
  hint = "If possible, provide details about the number of people and injuries.",
}: DetailsFormProps) {
  const { details, sendDetail } = useReport();
  const [text, setText] = useState("");
  const [error, setError] = useState(false);
  const fieldId = useId();
  const hintId = useId();
  const errorId = useId();
  const sent = details[type];

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!text.trim()) {
      setError(true);
      return;
    }
    sendDetail(type, text.trim());
    setText("");
    setError(false);
    toast.success("Details sent to the dispatcher");
  }

  return (
    <section aria-labelledby={`${fieldId}-label`} className="flex flex-col gap-3 rounded-xl border bg-muted p-4">
      <form onSubmit={submit} className="flex flex-col gap-3" noValidate>
        <Label id={`${fieldId}-label`} htmlFor={fieldId} className="text-base font-semibold">
          {label} <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <p id={hintId} className="flex gap-2 text-sm text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden="true" />
          {hint}
        </p>
        <Textarea
          id={fieldId}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError(false);
          }}
          placeholder="e.g. 2 people, one is bleeding, smoke on 3rd floor"
          aria-describedby={error ? `${hintId} ${errorId}` : hintId}
          aria-invalid={error || undefined}
          rows={3}
        />
        {error && (
          <p id={errorId} className="text-sm font-medium text-destructive">
            Write a few words before sending.
          </p>
        )}
        <Button type="submit" variant="outline" className="self-end">
          <Send />
          Send to dispatcher
        </Button>
      </form>

      {sent.length > 0 && (
        <ul aria-label="Sent details" className="flex flex-col gap-2 border-t pt-3">
          {sent.map((d) => (
            <li key={d.id} className="flex items-start gap-2 text-sm">
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
              <span className="flex-1">{d.text}</span>
              <span className="text-muted-foreground">Sent {timeFormat.format(d.sentAt)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
