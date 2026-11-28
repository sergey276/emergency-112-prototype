import { NavLink } from "react-router-dom";
import { House, MapPin } from "lucide-react";

import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

/** Bottom tab bar on phones; on larger screens it moves to the top of the page. */
export function BottomNav() {
  const { t } = useLanguage();
  const items = [
    { to: "/", label: t.nav.home, icon: House, end: true },
    { to: "/map", label: t.nav.map, icon: MapPin, end: false },
  ];

  return (
    <nav
      aria-label={t.nav.label}
      className="sticky bottom-0 z-20 border-t bg-background md:static md:border-t-0 md:border-b"
    >
      <ul className="mx-auto flex max-w-md justify-around md:max-w-5xl md:justify-start md:gap-2 md:px-5">
        {items.map(({ to, label, icon: Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  "flex min-w-24 flex-col items-center gap-1 px-4 py-3 text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 md:min-w-0 md:flex-row md:gap-2 md:text-base",
                  isActive && "font-semibold text-foreground [&_svg]:fill-current",
                )
              }
            >
              <Icon className="size-6 md:size-5" />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
