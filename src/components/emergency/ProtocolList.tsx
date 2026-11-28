import type { LucideIcon } from "lucide-react";

interface ProtocolListProps {
  steps: string[];
  icons: LucideIcon[];
}

export function ProtocolList({ steps, icons }: ProtocolListProps) {
  return (
    <ol className="flex flex-col gap-7">
      {steps.map((text, index) => {
        const Icon = icons[index];
        return (
          <li key={text} className="flex items-center gap-4 text-xl">
            <span className="w-6 shrink-0">{index + 1}.</span>
            {Icon && <Icon className="size-10 shrink-0 stroke-[1.25]" />}
            <span>{text}</span>
          </li>
        );
      })}
    </ol>
  );
}
