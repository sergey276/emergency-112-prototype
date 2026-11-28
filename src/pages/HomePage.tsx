import { Link } from "react-router-dom";
import { ChevronRight, MapPin, Phone } from "lucide-react";

import { EmergencyOptionCard } from "@/components/emergency/EmergencyOptionCard";
import { LocationStatusBadge } from "@/components/emergency/LocationStatusBadge";
import { SimulationPanel } from "@/components/SimulationPanel";
import { useLocation } from "@/state/LocationContext";
import { CITY_NAME } from "@/data/location";
import { emergencies } from "@/data/emergencies";

export function HomePage() {
  const { fire, accident } = emergencies;
  const { hasProblem } = useLocation();

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6 px-5 py-6">
      <Link
        to="/map"
        className="mx-auto flex items-center gap-2 rounded-full px-4 py-2 text-xl font-medium hover:bg-accent"
      >
        <MapPin className="size-6" />
        {CITY_NAME}
        <ChevronRight className="size-5" />
      </Link>
      {hasProblem && <LocationStatusBadge className="mx-auto -mt-4" />}

      <div>
        <h1 className="text-4xl font-bold">What do you need?</h1>
        <p className="mt-1 text-muted-foreground">Pick one. We call 112 and share your location.</p>
      </div>

      <div className="flex flex-col gap-8">
        {[fire, accident].map((e) => (
          <EmergencyOptionCard
            key={e.type}
            to={`/emergency/${e.type}`}
            label={e.label}
            description={e.cardDescription}
            icon={e.icon}
          />
        ))}
      </div>

      <EmergencyOptionCard
        to="/emergency/other"
        label={emergencies.other.label}
        icon={Phone}
        size="compact"
      />

      <SimulationPanel />
    </div>
  );
}
