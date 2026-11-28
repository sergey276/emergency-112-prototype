import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

interface PageHeaderProps {
  title: string;
  /** Where the back arrow leads; defaults to browser history. */
  backTo?: string;
}

export function PageHeader({ title, backTo }: PageHeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-20 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-md items-center gap-2 px-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => (backTo ? navigate(backTo) : navigate(-1))}
        >
          <ArrowLeft className="size-6" />
        </Button>
        <h1 className="text-xl font-semibold">{title}</h1>
      </div>
    </header>
  );
}
