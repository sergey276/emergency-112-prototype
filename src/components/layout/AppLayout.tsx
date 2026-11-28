import { useRef } from "react";
import { Outlet } from "react-router-dom";

import { BottomNav } from "@/components/layout/BottomNav";
import { DemoBar } from "@/components/layout/DemoBar";
import { LocationAnnouncer } from "@/components/layout/LocationAnnouncer";
import { useLanguage } from "@/i18n/LanguageContext";

interface AppLayoutProps {
  /** Screens of the emergency flow (detail, call) hide the navigation, as in the Figma design. */
  withNav?: boolean;
}

export function AppLayout({ withNav = false }: AppLayoutProps) {
  const { t } = useLanguage();
  const mainRef = useRef<HTMLElement>(null);

  return (
    <>
      {/* The app fills exactly one screen; the prototype demo bar sits below it. */}
      <div className="flex min-h-dvh flex-col">
        <a
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            mainRef.current?.focus();
          }}
          className="sr-only z-50 rounded-md bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          {t.skipToContent}
        </a>
        {withNav && <BottomNav />}
        <main
          id="main"
          ref={mainRef}
          tabIndex={-1}
          className="flex flex-1 flex-col outline-none max-md:order-first"
        >
          <Outlet />
        </main>
        <LocationAnnouncer />
      </div>
      <DemoBar />
    </>
  );
}
