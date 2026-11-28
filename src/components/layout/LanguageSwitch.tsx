import { useLanguage } from "@/i18n/LanguageContext";
import { LANGUAGES } from "@/i18n/translations";
import { cn } from "@/lib/utils";

/** Compact SK / EN switch – not in the Figma frames, so kept small and out of the layout flow. */
export function LanguageSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.languageLabel}
      className={cn("flex shrink-0 rounded-full border bg-background p-0.5 text-xs", className)}
    >
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={cn(
            "h-7 min-w-8 rounded-full px-2 font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
            lang === code
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
