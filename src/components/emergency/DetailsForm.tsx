import { useState, type FormEvent } from "react";
import { Info } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function DetailsForm() {
  const [text, setText] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    setText("");
  }

  return (
    <section className="flex flex-col gap-4 bg-muted px-5 py-6">
      <p className="flex gap-3 text-lg text-muted-foreground">
        <Info className="mt-1 size-6 shrink-0 text-foreground" />
        If possible, provide details about the number of people and injuries.
      </p>
      <form onSubmit={submit} className="relative">
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Describe the problem..."
          className="h-14 rounded-xl pr-20"
        />
        <Button type="submit" variant="ghost" className="absolute top-1.5 right-1.5">
          Send
        </Button>
      </form>
    </section>
  );
}
