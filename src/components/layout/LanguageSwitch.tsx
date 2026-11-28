import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";
import { LANGUAGES } from "@/i18n/translations";
import { cn } from "@/lib/utils";

export function LanguageSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.languageLabel}
      className={cn("flex shrink-0 rounded-md border p-0.5", className)}
    >
      {LANGUAGES.map((code) => (
        <Button
          key={code}
          variant={lang === code ? "default" : "ghost"}
          size="sm"
          lang={code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className="h-10 min-w-11 px-2"
        >
          {code.toUpperCase()}
        </Button>
      ))}
    </div>
  );
}
