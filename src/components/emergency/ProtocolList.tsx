import type { LucideIcon } from "lucide-react";

interface ProtocolListProps {
  steps: string[];
  icons: LucideIcon[];
}

/** Numbered steps with pictograms – Figma frame 10 · Fire Emergency Protocol. */
export function ProtocolList({ steps, icons }: ProtocolListProps) {
  return (
    <ol className="flex flex-col gap-8">
      {steps.map((text, index) => {
        const Icon = icons[index];
        return (
          <li key={text} className="flex min-h-[46px] items-center">
            <span className="w-[25px] shrink-0 text-base">{index + 1}.</span>
            <span className="flex size-11 shrink-0 items-center justify-center">
              {Icon && <Icon className="size-10 stroke-[1.25]" />}
            </span>
            <span className="ml-2.5 text-[15.5px] leading-[23px]">{text}</span>
          </li>
        );
      })}
    </ol>
  );
}
