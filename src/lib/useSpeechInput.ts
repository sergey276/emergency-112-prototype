import { useCallback, useEffect, useRef, useState } from "react";

import { LOCALES, type Lang } from "@/i18n/translations";

/* Minimal typings – the Web Speech API is not part of every TypeScript DOM lib. */
interface RecognitionResultEvent {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}
interface RecognitionErrorEvent {
  error: string;
}
interface Recognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((event: RecognitionResultEvent) => void) | null;
  onerror: ((event: RecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}
type RecognitionConstructor = new () => Recognition;

const RecognitionImpl: RecognitionConstructor | undefined =
  (window as unknown as { SpeechRecognition?: RecognitionConstructor }).SpeechRecognition ??
  (window as unknown as { webkitSpeechRecognition?: RecognitionConstructor })
    .webkitSpeechRecognition;

/** Speech recognition needs browser support and a secure context (https or localhost). */
export const speechSupported = Boolean(RecognitionImpl) && window.isSecureContext;

interface SpeechInputOptions {
  lang: Lang;
  onText: (text: string) => void;
  onError: (code: string) => void;
}

/** Dictation through the device microphone (Web Speech API). */
export function useSpeechInput({ lang, onText, onError }: SpeechInputOptions) {
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<Recognition | null>(null);
  const callbacks = useRef({ onText, onError });
  callbacks.current = { onText, onError };

  useEffect(() => () => recognitionRef.current?.abort(), []);

  const start = useCallback(() => {
    if (!RecognitionImpl || recognitionRef.current) return;
    const recognition = new RecognitionImpl();
    recognitionRef.current = recognition;
    recognition.lang = LOCALES[lang];
    recognition.interimResults = false;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join(" ")
        .trim();
      if (transcript) callbacks.current.onText(transcript);
    };
    // "aborted" also fires on a normal stop – not an error for the user.
    recognition.onerror = (event) => {
      if (event.error !== "aborted") callbacks.current.onError(event.error);
    };
    recognition.onend = () => {
      recognitionRef.current = null;
      setListening(false);
    };

    try {
      recognition.start();
      setListening(true);
    } catch {
      recognitionRef.current = null;
      callbacks.current.onError("start-failed");
    }
  }, [lang]);

  const stop = useCallback(() => recognitionRef.current?.stop(), []);

  return { listening, start, stop };
}
