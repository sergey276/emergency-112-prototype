import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { cn } from "@/lib/utils";

/**
 * Header variants measured from the Figma frames (360 × 720):
 * - `detail`  – title left, bottom border (Fire / Accident Emergency)
 * - `center`  – title centred, bottom border (Emergency call)
 * - `map`     – larger centred title, no border (Map)
 * - `plain`   – smaller title left, no border (Protocol)
 */
type HeaderVariant = "detail" | "center" | "map" | "plain";

interface PageHeaderProps {
  title: string;
  variant?: HeaderVariant;
  /** Remove the bottom border of `center` (Other emergency). */
  borderless?: boolean;
  /** Where the back arrow leads; defaults to browser history. */
  backTo?: string;
  /** Custom back action (e.g. confirm before leaving a call). */
  onBack?: () => void;
}

const styles: Record<HeaderVariant, { header: string; title: string; center: boolean }> = {
  detail: { header: "h-[79px] border-b", title: "text-xl font-medium", center: false },
  center: { header: "h-[79px] border-b", title: "text-xl font-medium", center: true },
  map: { header: "h-[90px]", title: "text-2xl font-medium", center: true },
  plain: { header: "h-[79px]", title: "text-lg font-medium", center: false },
};

export function PageHeader({
  title,
  variant = "detail",
  borderless = false,
  backTo,
  onBack,
}: PageHeaderProps) {
  const navigate = useNavigate();
  const { t } = useLanguage();
  useDocumentTitle(title);
  const style = styles[variant];

  function back() {
    if (onBack) onBack();
    else if (backTo) navigate(backTo);
    else navigate(-1);
  }

  return (
    <header
      className={cn("sticky top-0 z-20 bg-background", style.header, borderless && "border-b-0")}
    >
      <div className="relative mx-auto flex h-full max-w-md items-center gap-2.5 px-3.5">
        <Button variant="ghost" size="icon" className="shrink-0" aria-label={t.back} onClick={back}>
          <ArrowLeft className="size-6 stroke-[1.75]" />
        </Button>
        <h1
          tabIndex={-1}
          className={cn(
            "min-w-0 truncate outline-none",
            style.title,
            style.center && "absolute inset-x-16 text-center",
          )}
        >
          {title}
        </h1>
      </div>
    </header>
  );
}
