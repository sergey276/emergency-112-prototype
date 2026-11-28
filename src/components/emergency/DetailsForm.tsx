import { useId, useState, type FormEvent } from "react";
import { Info, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { EmergencyType } from "@/data/emergencies";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";
import { useReport } from "@/state/ReportContext";

interface DetailsFormProps {
  type: EmergencyType;
  /**
   * `section` – grey bottom section with a one-line input and "Send" (Fire / Accident frames),
   * `card` – grey card "Describe your problem:" with a text area (Other emergency frame).
   */
  variant?: "section" | "card";
  className?: string;
}

/** Optional details for the dispatcher, exactly as drawn in the Figma frames. */
export function DetailsForm({ type, variant = "section", className }: DetailsFormProps) {
  const { t } = useLanguage();
  const { sendDetail } = useReport();
  const [text, setText] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const fieldId = useId();
  const hintId = useId();

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!text.trim()) return;
    sendDetail(type, text.trim());
    setText("");
    setAnnouncement(t.details.sentToast);
  }

  const fieldClass =
    "min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted-foreground";

  // The frames have no visible confirmation; screen readers still hear that the text was sent.
  const status = (
    <p role="status" className="sr-only">
      {announcement}
    </p>
  );

  if (variant === "card") {
    return (
      <div
        className={cn(
          "flex min-h-[102px] flex-col gap-2.5 rounded-lg border bg-muted px-[18px] pt-[18px] pb-3 focus-within:ring-[3px] focus-within:ring-ring/50",
          className,
        )}
      >
        <label htmlFor={fieldId} className="flex items-center gap-3 text-[14.5px] font-medium">
          <Send className="size-[18px] stroke-[1.75]" aria-hidden="true" />
          {t.details.otherLabel}
        </label>
        <textarea
          id={fieldId}
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={2}
          placeholder={t.details.otherPlaceholder}
          className={cn(fieldClass, "resize-none leading-5")}
        />
        {status}
      </div>
    );
  }

  return (
    <section className={cn("flex flex-col bg-muted px-6 pt-[25px] pb-6", className)}>
      <p id={hintId} className="flex gap-4 text-base leading-6 text-muted-foreground">
        <Info className="mt-0.5 size-5 shrink-0 stroke-[1.75] text-foreground" aria-hidden="true" />
        {t.details.hint}
      </p>
      <form
        onSubmit={submit}
        className="mt-[13px] flex h-[55px] items-center rounded-lg border bg-background pr-1 pl-4 focus-within:ring-[3px] focus-within:ring-ring/50"
      >
        <label htmlFor={fieldId} className="sr-only">
          {t.details.label}
        </label>
        <input
          id={fieldId}
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t.details.placeholder}
          aria-describedby={hintId}
          className={fieldClass}
        />
        <Button type="submit" variant="ghost" className="h-10 px-3 text-[13px] font-medium">
          {t.details.send}
        </Button>
      </form>
      {status}
    </section>
  );
}
