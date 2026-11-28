import { useEffect, useRef, useState } from "react";
import { Mic, Square } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";
import { speechSupported, useSpeechInput } from "@/lib/useSpeechInput";
import { cn } from "@/lib/utils";

const FALLBACK_LISTENING_MS = 1500;

interface VoiceButtonProps {
  /** Receives the recognised (or sample) text. */
  onText: (text: string) => void;
  /** Inserted when the browser has no speech recognition, so the prototype works everywhere. */
  sample: string;
  /** Id of the element that shows the voice status message. */
  statusId: string;
  onStatus: (message: string) => void;
  /** Must be a stable function (e.g. a state setter). */
  onListeningChange: (listening: boolean) => void;
  className?: string;
}

/**
 * Microphone button for dictation. Uses real speech recognition where available
 * (Chrome, Edge, Safari); elsewhere it simulates listening and inserts a sample text.
 */
export function VoiceButton({
  onText,
  sample,
  statusId,
  onStatus,
  onListeningChange,
  className,
}: VoiceButtonProps) {
  const { t, lang } = useLanguage();
  const [fallbackListening, setFallbackListening] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const speech = useSpeechInput({
    lang,
    onText,
    onError: (code) =>
      onStatus(
        code === "not-allowed" || code === "service-not-allowed"
          ? t.voice.denied
          : code === "no-speech"
            ? t.voice.noSpeech
            : t.voice.error,
      ),
  });

  const listening = speechSupported ? speech.listening : fallbackListening;

  useEffect(() => onListeningChange(listening), [listening, onListeningChange]);

  function handleClick() {
    onStatus("");
    if (speechSupported) {
      if (speech.listening) speech.stop();
      else speech.start();
      return;
    }
    if (fallbackListening) return;
    setFallbackListening(true);
    timer.current = window.setTimeout(() => {
      setFallbackListening(false);
      onText(sample);
      onStatus(t.voice.simulated);
    }, FALLBACK_LISTENING_MS);
  }

  return (
    <Button
      type="button"
      variant={listening ? "destructive" : "ghost"}
      size="icon"
      aria-label={listening ? t.voice.stop : t.voice.start}
      aria-pressed={listening}
      aria-describedby={statusId}
      onClick={handleClick}
      className={cn("shrink-0", listening && "motion-safe:animate-pulse", className)}
    >
      {listening && speechSupported ? (
        <Square className="fill-current" />
      ) : (
        <Mic className="size-5 stroke-[1.75]" />
      )}
    </Button>
  );
}
