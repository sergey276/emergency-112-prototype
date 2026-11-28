import { useEffect, useRef } from "react";
import { useLocation as useRouterLocation } from "react-router-dom";

/**
 * After client-side navigation move focus to the page heading, so screen reader
 * and keyboard users start at the top of the new screen.
 */
export function RouteFocus() {
  const { pathname } = useRouterLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    document.querySelector<HTMLElement>("main h1")?.focus();
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
