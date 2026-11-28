import { Link, Navigate, useParams } from "react-router-dom";

import { PageHeader } from "@/components/layout/PageHeader";
import { ProtocolList } from "@/components/emergency/ProtocolList";
import { Button } from "@/components/ui/button";
import { emergencies, isEmergencyType } from "@/data/emergencies";
import { useLanguage } from "@/i18n/LanguageContext";

/** Figma frames 10 · Fire Emergency Protocol, 08 · Safety (Traffic accident), Emergency protocol. */
export function ProtocolPage() {
  const { type } = useParams();
  const { t } = useLanguage();
  if (!isEmergencyType(type)) return <Navigate to="/" replace />;
  const texts = t.emergencies[type];

  return (
    <>
      <PageHeader title={texts.protocolTitle} variant="plain" backTo="/" />
      <div className="mx-auto flex w-full max-w-md flex-col px-[21px] pt-[41px] pb-8">
        <ProtocolList steps={texts.protocol} icons={emergencies[type].protocolIcons} />
        <Button
          asChild
          variant="outline"
          className="mx-auto mt-[59px] h-[45px] w-[191px] rounded-full border-[1.5px] border-foreground text-[17px] font-normal shadow-none"
        >
          <Link to="/map">{t.protocol.viewMap}</Link>
        </Button>
      </div>
    </>
  );
}
