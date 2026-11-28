import { Outlet } from "react-router-dom";

import { BottomNav } from "@/components/layout/BottomNav";

interface AppLayoutProps {
  /** Screens of the emergency flow (detail, call) hide the navigation, as in the Figma design. */
  withNav?: boolean;
}

export function AppLayout({ withNav = false }: AppLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <main id="main" className="flex flex-1 flex-col">
        <Outlet />
      </main>
      {withNav && <BottomNav />}
    </div>
  );
}
