import { useId, useRef, useState, type FormEvent } from "react";
import { CircleCheck, Info, Send } from "lucide-react";
import { toast } from "sonner";

import { VoiceButton } from "@/components/emergency/VoiceButton";
import { Button } from "@/components/ui/button";
import type { EmergencyType } from "@/data/emergencies";
import { useLanguage } from "@/i18n/LanguageContext";
import { LOCALES } from "@/i18n/translations";
import { cn } from "@/lib/utils";
import { useReport } from "@/state/ReportContext";

interface DetailsFormProps {
  type: EmergencyType;
  /**
   * `section` – grey bottom section with a one-line input (Fire / Accident frames),
   * `card` – grey card "Describe your problem:" with a text area (Other emergency frame).
   */
  variant?: "section" | "card";
  className?: string;
}

/** Optional details for the dispatcher – with validation, voice input and a "sent" state. */
export function DetailsForm({ type, variant = "section", className }: DetailsFormProps) {
  const { t, lang } = useLanguage();
  const { details, sendDetail } = useReport();
  const [text, setText] = useState("");
  const [error, setError] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState("");
  const [listening, setListening] = useState(false);
  const textRef = useRef(text);
  textRef.current = text;
  const fieldId = useId();
  const hintId = useId();
  const errorId = useId();
  const voiceStatusId = useId();
  const sent = details[type];
  const timeFormat = new Intl.DateTimeFormat(LOCALES[lang], { hour: "2-digit", minute: "2-digit" });
  const describedBy = [variant === "section" && hintId, error && errorId].filter(Boolean).join(" ");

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

  const fieldProps = {
    id: fieldId,
    value: text,
    onChange: (e: { target: { value: string } }) => {
      setText(e.target.value);
      if (error) setError(false);
    },
    "aria-describedby": describedBy || undefined,
    "aria-invalid": error || undefined,
    className:
      "min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted-foreground",
  };

  const voice = (
    <VoiceButton
      onText={appendText}
      sample={t.details.voiceSample}
      statusId={voiceStatusId}
      onStatus={setVoiceMessage}
      onListeningChange={setListening}
      className="size-10"
    />
  );

  const sendButton = (
    <Button type="submit" variant="ghost" className="h-10 px-3 text-[13px] font-medium">
      {t.details.send}
    </Button>
  );

  const feedback = (
    <>
      <p
        id={voiceStatusId}
        role="status"
        className="text-[13px] text-muted-foreground empty:hidden"
      >
        {listening ? t.voice.listening : voiceMessage}
      </p>
      {error && (
        <p id={errorId} className="text-[13px] font-medium text-destructive">
          {t.details.error}
        </p>
      )}
      {sent.length > 0 && (
        <ul aria-label={t.details.sentList} className="flex flex-col gap-1.5">
          {sent.map((d) => (
            <li key={d.id} className="flex items-start gap-2 text-[13px]">
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
              <span className="flex-1">{d.text}</span>
              <span className="text-muted-foreground">
                {t.details.sentAt(timeFormat.format(d.sentAt))}
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );

  if (variant === "card") {
    return (
      <form
        onSubmit={submit}
        noValidate
        className={cn(
          "flex min-h-[102px] flex-col gap-2 rounded-lg border bg-muted px-[18px] pt-4 pb-2 focus-within:ring-[3px] focus-within:ring-ring/50",
          className,
        )}
      >
        <label htmlFor={fieldId} className="flex items-center gap-3 text-[14.5px] font-medium">
          <Send className="size-[18px] stroke-[1.75]" aria-hidden="true" />
          {t.details.otherLabel}
        </label>
        <textarea
          {...fieldProps}
          rows={2}
          placeholder={t.details.otherPlaceholder}
          className={cn(fieldProps.className, "resize-none leading-5")}
        />
        <div className="-mr-2 flex justify-end">
          {voice}
          {sendButton}
        </div>
        {feedback}
      </form>
    );
  }

  return (
    <section className={cn("flex flex-col gap-3 bg-muted px-6 pt-[25px] pb-6", className)}>
      <p id={hintId} className="flex gap-4 text-base leading-6 text-muted-foreground">
        <Info className="mt-0.5 size-5 shrink-0 stroke-[1.75] text-foreground" aria-hidden="true" />
        {t.details.hint}
      </p>
      <form
        onSubmit={submit}
        noValidate
        className="mt-0.5 flex h-[55px] items-center rounded-lg border bg-background pr-1 pl-4 focus-within:ring-[3px] focus-within:ring-ring/50"
      >
        <label htmlFor={fieldId} className="sr-only">
          {t.details.label}
        </label>
        <input {...fieldProps} type="text" placeholder={t.details.placeholder} />
        {voice}
        {sendButton}
      </form>
      {feedback}
    </section>
  );
}
