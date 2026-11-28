import { Link, Navigate, useParams } from "react-router-dom";

import { PageHeader } from "@/components/layout/PageHeader";
import { ProtocolList, type ProtocolListStyle } from "@/components/emergency/ProtocolList";
import { Button } from "@/components/ui/button";
import { emergencies, isEmergencyType, type EmergencyType } from "@/data/emergencies";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

/** The three protocol frames in Figma differ slightly – each is reproduced as drawn. */
const frames: Record<
  EmergencyType,
  {
    header: "plain" | "plainBold" | "plainLarge";
    list: ProtocolListStyle;
    content: string;
    button: string;
  }
> = {
  // 10 · Fire Emergency Protocol
  fire: {
    header: "plain",
    list: "fire",
    content: "px-[21px] pt-[41px]",
    button: "mt-[59px] h-[45px] w-[191px] border-[1.5px] text-[17px] font-normal",
  },
  // 08 · Safety – Traffic accident Protocol
  accident: {
    header: "plainBold",
    list: "accident",
    content: "px-[25px] pt-[22px]",
    button: "mt-[22px] h-[50px] w-[191px] border-[1.5px] text-[17px] font-normal",
  },
  // Emergency protocol
  other: {
    header: "plainLarge",
    list: "other",
    content: "px-[23px] pt-[18px] text-[#22223b]",
    button: "mt-[18px] h-[49px] w-[225px] border-2 border-[#22223b] text-[17px] font-bold",
  },
};

export function ProtocolPage() {
  const { type } = useParams();
  const { t } = useLanguage();
  if (!isEmergencyType(type)) return <Navigate to="/" replace />;
  const texts = t.emergencies[type];
  const frame = frames[type];

  return (
    <>
      <PageHeader title={texts.protocolTitle} variant={frame.header} backTo="/" />
      <div className={cn("mx-auto flex w-full max-w-md flex-col pb-8", frame.content)}>
        <ProtocolList
          steps={texts.protocol}
          icons={emergencies[type].protocolIcons}
          style={frame.list}
        />
        <Button
          asChild
          variant="outline"
          className={cn(
            "mx-auto rounded-full border-foreground bg-transparent shadow-none",
            frame.button,
          )}
        >
          <Link to="/map">{t.protocol.viewMap}</Link>
        </Button>
      </div>
    </>
  );
}
