import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";
import { useDocumentTitle } from "@/lib/useDocumentTitle";

interface PageHeaderProps {
  title: string;
  /** Where the back arrow leads; defaults to browser history. */
  backTo?: string;
  /** Hide the back arrow (e.g. during an active call). */
  hideBack?: boolean;
}

export function PageHeader({ title, backTo, hideBack = false }: PageHeaderProps) {
  const navigate = useNavigate();
  const { t } = useLanguage();
  useDocumentTitle(title);

  return (
    <header className="sticky top-0 z-20 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-5xl items-center gap-2 px-3 md:px-5">
        {hideBack ? (
          <span className="size-11 shrink-0" aria-hidden="true" />
        ) : (
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0"
            aria-label={t.back}
            onClick={() => (backTo ? navigate(backTo) : navigate(-1))}
          >
            <ArrowLeft className="size-6" />
          </Button>
        )}
        <h1 tabIndex={-1} className="min-w-0 flex-1 truncate text-xl font-semibold outline-none">
          {title}
        </h1>
        <LanguageSwitch />
      </div>
    </header>
  );
}
