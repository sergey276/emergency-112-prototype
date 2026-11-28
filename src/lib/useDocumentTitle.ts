import { useEffect } from "react";

/** Each screen gets its own document title (announced by screen readers on navigation). */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = `${title} · Emergency 112`;
  }, [title]);
}
