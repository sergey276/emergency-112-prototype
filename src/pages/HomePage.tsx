import { Link } from "react-router-dom";
import { ChevronRight, MapPin, Phone } from "lucide-react";

import { EmergencyOptionCard } from "@/components/emergency/EmergencyOptionCard";
import { LocationStatusBadge } from "@/components/emergency/LocationStatusBadge";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { SimulationPanel } from "@/components/SimulationPanel";
import { CITY_NAME } from "@/data/location";
import { emergencies } from "@/data/emergencies";
import { useLanguage } from "@/i18n/LanguageContext";
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { useLocation } from "@/state/LocationContext";

export function HomePage() {
  const { t } = useLanguage();
  const { hasProblem } = useLocation();
  useDocumentTitle(t.home.docTitle);

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6 px-5 py-6 md:max-w-3xl md:py-10">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/map"
          aria-label={t.home.locationLink(CITY_NAME)}
          className="-ml-4 flex items-center gap-2 rounded-full px-4 py-2 text-xl font-medium outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <MapPin className="size-6" />
          {CITY_NAME}
          <ChevronRight className="size-5" />
        </Link>
        <LanguageSwitch />
      </div>
      {hasProblem && <LocationStatusBadge className="-mt-4" />}

      <div>
        <h1 tabIndex={-1} className="text-4xl font-bold outline-none">
          {t.home.title}
        </h1>
        <p className="mt-1 text-muted-foreground">{t.home.subtitle}</p>
      </div>

      <ul className="grid gap-8 md:grid-cols-2 md:gap-6">
        {(["fire", "accident"] as const).map((type) => (
          <li key={type}>
            <EmergencyOptionCard
              to={`/emergency/${type}`}
              label={t.emergencies[type].label}
              description={t.emergencies[type].cardDescription}
              icon={emergencies[type].icon}
            />
          </li>
        ))}
      </ul>

      <EmergencyOptionCard
        to="/emergency/other"
        label={t.emergencies.other.label}
        description={t.emergencies.other.cardDescription}
        icon={Phone}
        size="compact"
      />

      <SimulationPanel />
    </div>
  );
}
