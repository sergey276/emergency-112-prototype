import { Link, Navigate, useParams } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { ProtocolList } from "@/components/emergency/ProtocolList";
import { Button } from "@/components/ui/button";
import { emergencies, isEmergencyType } from "@/data/emergencies";
import { useLanguage } from "@/i18n/LanguageContext";

export function ProtocolPage() {
  const { type } = useParams();
  const { t } = useLanguage();
  if (!isEmergencyType(type)) return <Navigate to="/" replace />;
  const texts = t.emergencies[type];

  return (
    <>
      <PageHeader title={texts.protocolTitle} backTo="/" />
      <div className="mx-auto flex w-full max-w-md flex-col gap-8 px-5 py-8 md:max-w-2xl">
        <p className="text-lg text-muted-foreground">{t.protocol.intro}</p>
        <ProtocolList steps={texts.protocol} icons={emergencies[type].protocolIcons} />
        <div className="flex flex-col gap-3">
          <Button asChild variant="outline" size="lg">
            <Link to="/map">
              <MapPin />
              {t.protocol.viewMap}
            </Link>
          </Button>
          <Button asChild variant="ghost" size="lg">
            <Link to={`/emergency/${type}/call`}>
              <Phone />
              {t.protocol.callAgain}
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
}
