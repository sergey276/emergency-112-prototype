import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export type ProtocolListStyle = "fire" | "accident" | "other";

/** Spacing, icon and text sizes measured from the three protocol frames. */
const styles: Record<
  ProtocolListStyle,
  { list: string; number: string; icon: string; iconBox: string; text: string }
> = {
  fire: {
    list: "gap-8",
    number: "w-[25px] text-base",
    iconBox: "size-11",
    icon: "size-10 stroke-[1.25]",
    text: "ml-2.5 text-[15.5px] leading-[23px]",
  },
  accident: {
    list: "gap-[25px]",
    number: "w-[34px] text-lg",
    iconBox: "size-[38px]",
    icon: "size-[33px] stroke-[1.25]",
    text: "ml-3.5 text-lg leading-[26px]",
  },
  other: {
    list: "gap-[19px]",
    number: "w-10 text-lg",
    iconBox: "size-[30px]",
    icon: "size-[26px] stroke-[1.25]",
    text: "ml-[17px] text-lg leading-6",
  },
};

interface ProtocolListProps {
  steps: string[];
  icons: LucideIcon[];
  style?: ProtocolListStyle;
}

export function ProtocolList({ steps, icons, style = "fire" }: ProtocolListProps) {
  const s = styles[style];

  return (
    <ol className={cn("flex flex-col", s.list)}>
      {steps.map((text, index) => {
        const Icon = icons[index];
        return (
          <li key={text} className="flex min-h-[46px] items-center">
            <span className={cn("shrink-0", s.number)}>{index + 1}.</span>
            <span className={cn("flex shrink-0 items-center justify-center", s.iconBox)}>
              {Icon && <Icon className={s.icon} />}
            </span>
            <span className={s.text}>{text}</span>
          </li>
        );
      })}
    </ol>
  );
}
