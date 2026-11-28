import { useId, useRef, useState, type FormEvent } from "react";
import { CircleCheck, Info, Send } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { VoiceButton } from "@/components/emergency/VoiceButton";
import type { EmergencyType } from "@/data/emergencies";
import { useLanguage } from "@/i18n/LanguageContext";
import { LOCALES } from "@/i18n/translations";
import { useReport } from "@/state/ReportContext";

interface DetailsFormProps {
  type: EmergencyType;
  label?: string;
  hint?: string;
}

/** Optional written details for the dispatcher – with validation and a clear "sent" state. */
export function DetailsForm({ type, label, hint }: DetailsFormProps) {
  const { t, lang } = useLanguage();
  const { details, sendDetail } = useReport();
  const [text, setText] = useState("");
  const [error, setError] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState("");
  const [listening, setListening] = useState(false);
  const textRef = useRef(text);
  textRef.current = text;
  const voiceStatusId = useId();
  const fieldId = useId();
  const hintId = useId();
  const errorId = useId();
  const sent = details[type];
  const timeFormat = new Intl.DateTimeFormat(LOCALES[lang], { hour: "2-digit", minute: "2-digit" });

  // Dictated text is appended – the user may have typed something already.
  function appendText(spoken: string) {
    const current = textRef.current.trim();
    setText(current ? `${current} ${spoken}` : spoken);
    setError(false);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!text.trim()) {
      setError(true);
      return;
    }
    sendDetail(type, text.trim());
    setText("");
    setError(false);
    toast.success(t.details.sentToast);
  }

  return (
    <section
      aria-labelledby={`${fieldId}-label`}
      className="flex flex-col gap-3 rounded-xl border bg-muted p-4"
    >
      <form onSubmit={submit} className="flex flex-col gap-3" noValidate>
        <Label id={`${fieldId}-label`} htmlFor={fieldId} className="text-base font-semibold">
          {label ?? t.details.label}{" "}
          <span className="font-normal text-muted-foreground">{t.details.optional}</span>
        </Label>
        <p id={hintId} className="flex gap-2 text-sm text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden="true" />
          {hint ?? t.details.hint}
        </p>
        <div className="flex items-start gap-2">
          <Textarea
            id={fieldId}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (error) setError(false);
            }}
            placeholder={t.details.placeholder}
            aria-describedby={error ? `${hintId} ${errorId}` : hintId}
            aria-invalid={error || undefined}
            rows={3}
            className="flex-1"
          />
          <VoiceButton
            onText={appendText}
            sample={t.details.voiceSample}
            statusId={voiceStatusId}
            onStatus={setVoiceMessage}
            onListeningChange={setListening}
          />
        </div>
        <p id={voiceStatusId} role="status" className="min-h-5 text-sm text-muted-foreground">
          {listening ? t.voice.listening : voiceMessage}
        </p>
        {error && (
          <p id={errorId} className="text-sm font-medium text-destructive">
            {t.details.error}
          </p>
        )}
        <Button type="submit" variant="outline" className="self-end">
          <Send />
          {t.details.send}
        </Button>
      </form>

      {sent.length > 0 && (
        <ul aria-label={t.details.sentList} className="flex flex-col gap-2 border-t pt-3">
          {sent.map((d) => (
            <li key={d.id} className="flex items-start gap-2 text-sm">
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
              <span className="flex-1">{d.text}</span>
              <span className="text-muted-foreground">
                {t.details.sentAt(timeFormat.format(d.sentAt))}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
