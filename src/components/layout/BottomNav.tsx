import { NavLink, useLocation as useRouterLocation } from "react-router-dom";
import { House, MapPin } from "lucide-react";

import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

/** Tab bar from the Figma frames; on larger screens it moves to the top of the page. */
export function BottomNav() {
  const { t } = useLanguage();
  const { pathname } = useRouterLocation();
  // Protocol frames show a small grab handle at the top of the tab bar.
  const withHandle = pathname.endsWith("/protocol");
  const items = [
    { to: "/", label: t.nav.home, icon: House, end: true },
    { to: "/map", label: t.nav.map, icon: MapPin, end: false },
  ];

  return (
    <nav
      aria-label={t.nav.label}
      className="relative sticky bottom-0 z-20 border-t bg-background pb-[env(safe-area-inset-bottom)] md:static md:border-t-0 md:border-b md:pb-0"
    >
      {withHandle && (
        <span
          aria-hidden="true"
          className="absolute top-1.5 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-border md:hidden"
        />
      )}
      <ul className="mx-auto flex h-[74px] max-w-md items-center justify-between px-[22px] md:h-auto md:max-w-5xl md:justify-start md:gap-2 md:px-5">
        {items.map(({ to, label, icon: Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  "flex w-[76px] flex-col items-center gap-1 rounded-md py-1.5 text-sm text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 md:w-auto md:flex-row md:gap-2 md:px-4 md:py-3 md:text-base",
                  isActive
                    ? "font-semibold [&_svg]:fill-current [&_svg_circle]:fill-background [&_svg_circle]:stroke-background"
                    : "text-muted-foreground",
                )
              }
            >
              <Icon className="size-6 stroke-[1.75]" />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
