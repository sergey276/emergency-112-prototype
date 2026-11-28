import { ChevronDown, MapPin, Phone } from "lucide-react";

import { EmergencyOptionCard } from "@/components/emergency/EmergencyOptionCard";
import { CITY_NAME } from "@/data/location";
import { emergencies } from "@/data/emergencies";

export function HomePage() {
  const { fire, accident } = emergencies;

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6 px-5 py-6">
      <div className="flex items-center justify-center gap-3 text-2xl font-medium">
        <MapPin className="size-6" />
        {CITY_NAME}
        <ChevronDown className="ml-4 size-5" />
      </div>

      <div>
        <h1 className="text-4xl font-bold">What do you need?</h1>
        <p className="mt-1 text-muted-foreground">Pick one. We call 112 and share your location.</p>
      </div>

      <div className="flex flex-col gap-8">
        {[fire, accident].map((e) => (
          <EmergencyOptionCard
            key={e.type}
            to={`/map?for=${e.type}`}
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
    </div>
  );
}
