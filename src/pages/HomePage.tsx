import { Link } from "react-router-dom";
import { ChevronRight, MapPin, Phone } from "lucide-react";

import { EmergencyOptionCard } from "@/components/emergency/EmergencyOptionCard";
import { LocationStatusBadge } from "@/components/emergency/LocationStatusBadge";
import { SimulationPanel } from "@/components/SimulationPanel";
import { CITY_NAME } from "@/data/location";
import { emergencies } from "@/data/emergencies";
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { useLocation } from "@/state/LocationContext";

export function HomePage() {
  const { fire, accident, other } = emergencies;
  const { hasProblem } = useLocation();
  useDocumentTitle("Home");

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6 px-5 py-6 md:max-w-3xl md:py-10">
      <Link
        to="/map"
        aria-label={`Your location: ${CITY_NAME}. Show on map`}
        className="mx-auto flex items-center gap-2 rounded-full px-4 py-2 text-xl font-medium outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <MapPin className="size-6" />
        {CITY_NAME}
        <ChevronRight className="size-5" />
      </Link>
      {hasProblem && <LocationStatusBadge className="mx-auto -mt-4" />}

      <div>
        <h1 tabIndex={-1} className="text-4xl font-bold outline-none">
          What do you need?
        </h1>
        <p className="mt-1 text-muted-foreground">Pick one. We call 112 and share your location.</p>
      </div>

      <ul className="grid gap-8 md:grid-cols-2 md:gap-6">
        {[fire, accident].map((e) => (
          <li key={e.type}>
            <EmergencyOptionCard
              to={`/emergency/${e.type}`}
              label={e.label}
              description={e.cardDescription}
              icon={e.icon}
            />
          </li>
        ))}
      </ul>

      <EmergencyOptionCard
        to="/emergency/other"
        label={other.label}
        description={other.cardDescription}
        icon={Phone}
        size="compact"
      />

      <SimulationPanel />
    </div>
  );
}
