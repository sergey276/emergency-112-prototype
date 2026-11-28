import { useEffect } from "react";

import { useLanguage } from "@/i18n/LanguageContext";

/** Each screen gets its own document title (announced by screen readers on navigation). */
export function useDocumentTitle(title: string) {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = `${title} · ${t.appName}`;
  }, [title, t.appName]);
}
