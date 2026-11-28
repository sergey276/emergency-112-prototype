import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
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
  useDocumentTitle(title);

  return (
    <header className="sticky top-0 z-20 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-5xl items-center gap-2 px-3 md:px-5">
        {hideBack ? (
          <span className="size-11" aria-hidden="true" />
        ) : (
          <Button
            variant="ghost"
            size="icon"
            aria-label="Back"
            onClick={() => (backTo ? navigate(backTo) : navigate(-1))}
          >
            <ArrowLeft className="size-6" />
          </Button>
        )}
        <h1 tabIndex={-1} className="text-xl font-semibold outline-none">
          {title}
        </h1>
      </div>
    </header>
  );
}
