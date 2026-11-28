import { useId } from "react";
import { FlaskConical } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useSimulation, type CallMode, type GpsMode } from "@/state/SimulationContext";

interface Option<T extends string> {
  value: T;
  label: string;
  hint: string;
}

const gpsOptions: Option<GpsMode>[] = [
  { value: "live", label: "Live GPS", hint: "Accurate position (±5 m)" },
  { value: "weak", label: "Weak signal", hint: "Indoors – inaccurate position (±180 m)" },
  { value: "unavailable", label: "No GPS", hint: "Location is denied or unavailable" },
];

const callOptions: Option<CallMode>[] = [
  { value: "connects", label: "Call connects", hint: "Dispatcher answers after ~2 s" },
  { value: "fails", label: "Call fails", hint: "No network – the first call attempt fails" },
];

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
    <fieldset className="grid gap-3">
      <legend className="mb-3 font-semibold">{legend}</legend>
      <RadioGroup value={value} onValueChange={(v) => onChange(v as T)}>
        {options.map((o) => (
          <Label
            key={o.value}
            htmlFor={`${id}-${o.value}`}
            className="flex cursor-pointer items-start gap-3 rounded-lg border p-3 font-normal has-[[data-state=checked]]:border-foreground"
          >
            <RadioGroupItem id={`${id}-${o.value}`} value={o.value} className="mt-0.5" />
            <span className="grid gap-1">
              <span className="font-medium">{o.label}</span>
              <span className="text-muted-foreground">{o.hint}</span>
            </span>
          </Label>
        ))}
      </RadioGroup>
    </fieldset>
  );
}

/** Prototype-only panel for switching simulated GPS / call states (for testing and the video). */
export function SimulationPanel() {
  const { gpsMode, callMode, setGpsMode, setCallMode } = useSimulation();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="mx-auto text-muted-foreground">
          <FlaskConical />
          Prototype: simulate GPS &amp; call problems
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Simulation settings</DialogTitle>
          <DialogDescription>
            This prototype makes no real calls and uses no real GPS. Choose which situation to
            simulate.
          </DialogDescription>
        </DialogHeader>
        <OptionGroup legend="GPS" value={gpsMode} options={gpsOptions} onChange={setGpsMode} />
        <OptionGroup legend="Phone call" value={callMode} options={callOptions} onChange={setCallMode} />
      </DialogContent>
    </Dialog>
  );
}
