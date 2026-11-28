import { Link } from "react-router-dom";
import { ChevronDown, MapPin, Phone } from "lucide-react";

import { EmergencyOptionCard } from "@/components/emergency/EmergencyOptionCard";
import { LocationStatusBadge } from "@/components/emergency/LocationStatusBadge";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { CITY_NAME } from "@/data/location";
import { emergencies } from "@/data/emergencies";
import { useLanguage } from "@/i18n/LanguageContext";
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { useLocation } from "@/state/LocationContext";

/** Figma frame 02 · Home (360 × 720). */
export function HomePage() {
  const { t } = useLanguage();
  const { hasProblem } = useLocation();
  useDocumentTitle(t.home.docTitle);

  return (
    <div className="relative mx-auto flex w-full max-w-md flex-col px-6 md:max-w-3xl">
      {/* In the frame the location group sits ~20 px right of centre. */}
      <div className="flex h-20 items-center justify-center pl-10">
        <Link
          to="/map"
          aria-label={t.home.locationLink(CITY_NAME)}
          className="flex items-center rounded-md px-2 py-1 text-[19px] font-medium outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <MapPin className="mr-2.5 size-5 stroke-[1.75]" />
          {CITY_NAME}
          <ChevronDown className="ml-9 size-5 stroke-[1.75]" />
        </Link>
        <LanguageSwitch className="absolute top-5 left-3" />
      </div>
      {hasProblem && <LocationStatusBadge className="mx-auto -mt-3 mb-2" />}

      <h1 tabIndex={-1} className="text-[28px] leading-[34px] font-bold outline-none">
        {t.home.title}
      </h1>
      <p className="mt-0.5 text-[13px] text-muted-foreground">{t.home.subtitle}</p>

      <ul className="mt-[15px] grid gap-[39px] md:grid-cols-2 md:gap-6">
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

      <div className="mt-[33px] mb-5">
        <EmergencyOptionCard
          to="/emergency/other"
          label={t.emergencies.other.label}
          icon={Phone}
          size="compact"
        />
      </div>
    </div>
  );
}
