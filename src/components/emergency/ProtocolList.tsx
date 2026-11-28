import type { ProtocolStep } from "@/data/emergencies";

export function ProtocolList({ steps }: { steps: ProtocolStep[] }) {
  return (
    <ol className="flex flex-col gap-7">
      {steps.map(({ text, icon: Icon }, index) => (
        <li key={text} className="flex items-center gap-4 text-xl">
          <span className="w-6 shrink-0">{index + 1}.</span>
          <Icon className="size-10 shrink-0 stroke-[1.25]" />
          <span>{text}</span>
        </li>
      ))}
    </ol>
  );
}
