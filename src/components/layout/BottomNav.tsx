import { NavLink } from "react-router-dom";
import { House, MapPin } from "lucide-react";

import { cn } from "@/lib/utils";

const items = [
  { to: "/", label: "Home", icon: House, end: true },
  { to: "/map", label: "Map", icon: MapPin, end: false },
];

export function BottomNav() {
  return (
    <nav className="sticky bottom-0 z-20 border-t bg-background">
      <ul className="mx-auto flex max-w-md justify-around">
        {items.map(({ to, label, icon: Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  "flex min-w-24 flex-col items-center gap-1 px-4 py-3 text-sm text-muted-foreground",
                  isActive && "font-semibold text-foreground [&_svg]:fill-current",
                )
              }
            >
              <Icon className="size-6" />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
