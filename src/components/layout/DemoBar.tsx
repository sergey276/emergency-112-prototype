import { useId } from "react";
import { FlaskConical } from "lucide-react";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useLanguage } from "@/i18n/LanguageContext";
import { useSimulation, type CallMode, type GpsMode } from "@/state/SimulationContext";

interface Option<T extends string> {
  value: T;
  label: string;
}

function OptionGroup<T extends string>({
  legend,
  value,
  options,
  onChange,
}: {
  legend: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
}) {
  const id = useId();
  return (
    <fieldset className="flex flex-wrap items-center gap-x-4 gap-y-1">
      <legend className="float-left mr-1 font-semibold">{legend}:</legend>
      <RadioGroup
        value={value}
        onValueChange={(v) => onChange(v as T)}
        className="flex flex-wrap gap-x-1 gap-y-0"
      >
        {options.map((o) => (
          <Label
            key={o.value}
            htmlFor={`${id}-${o.value}`}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-2 font-normal hover:bg-accent"
          >
            <RadioGroupItem id={`${id}-${o.value}`} value={o.value} />
            {o.label}
          </Label>
        ))}
      </RadioGroup>
    </fieldset>
  );
}

/**
 * Prototype controls – not part of the app design.
 * Switches the simulated GPS and call outcome to demonstrate the problem scenario.
 */
export function DemoBar() {
  const { t } = useLanguage();
  const { gpsMode, callMode, setGpsMode, setCallMode } = useSimulation();

  const gpsOptions: Option<GpsMode>[] = [
    { value: "live", label: t.demo.gpsLive },
    { value: "weak", label: t.demo.gpsWeak },
    { value: "unavailable", label: t.demo.gpsUnavailable },
  ];
  const callOptions: Option<CallMode>[] = [
    { value: "connects", label: t.demo.callConnects },
    { value: "fails", label: t.demo.callFails },
  ];

  return (
    <aside aria-label={t.demo.label} className="border-t border-dashed bg-muted text-sm">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-1 px-5 py-2">
        <span className="flex items-center gap-2 font-semibold text-muted-foreground">
          <FlaskConical className="size-4" aria-hidden="true" />
          {t.demo.label}
        </span>
        <OptionGroup
          legend={t.demo.gps}
          value={gpsMode}
          options={gpsOptions}
          onChange={setGpsMode}
        />
        <OptionGroup
          legend={t.demo.call}
          value={callMode}
          options={callOptions}
          onChange={setCallMode}
        />
      </div>
    </aside>
  );
}
