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
 * - `plain`   – smaller title left, no border (Fire Emergency Protocol)
 * - `plainBold` – bold title left, no border (Traffic accident Protocol)
 * - `plainLarge` – large bold title left, no border (Emergency Protocol)
 * - `centerPlain` – smaller centred title, no border (Other emergency)
 */
type HeaderVariant =
  "detail" | "center" | "map" | "plain" | "plainBold" | "plainLarge" | "centerPlain";

interface PageHeaderProps {
  title: string;
  variant?: HeaderVariant;
  /** Where the back arrow leads; defaults to browser history. */
  backTo?: string;
}

const styles: Record<HeaderVariant, { header: string; title: string; center: boolean }> = {
  detail: { header: "h-[79px] border-b", title: "text-xl font-medium", center: false },
  center: { header: "h-[79px] border-b", title: "text-xl font-medium", center: true },
  map: { header: "h-[90px]", title: "text-2xl font-medium", center: true },
  plain: { header: "h-[79px]", title: "text-lg font-medium", center: false },
  plainBold: { header: "h-[90px]", title: "pt-2 text-[17px] font-bold", center: false },
  plainLarge: {
    header: "h-[90px]",
    title: "pt-2 text-[22px] font-bold text-[#22223b]",
    center: false,
  },
  centerPlain: { header: "h-[68px]", title: "text-lg font-medium", center: true },
};

export function PageHeader({ title, variant = "detail", backTo }: PageHeaderProps) {
  const navigate = useNavigate();
  const { t } = useLanguage();
  useDocumentTitle(title);
  const style = styles[variant];

  function back() {
    if (backTo) navigate(backTo);
    else navigate(-1);
  }

  return (
    <header className={cn("sticky top-0 z-20 bg-background", style.header)}>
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
