import { cn } from "@/lib/utils";

/** Bar heights traced from the waveform in Figma frame 07 (relative to 67 px). */
const BARS = [0.12, 0.33, 0.72, 0.5, 0.55, 1, 0.55, 0.4, 0.5, 0.2, 0.12];

/** Animated "voice" waveform shown while the call is active. */
export function CallWave({ active = true, className }: { active?: boolean; className?: string }) {
  return (
    <div className={cn("flex h-[67px] items-center justify-center gap-[8.5px]", className)}>
      {BARS.map((height, i) => (
        <span
          key={i}
          className="call-wave-bar w-[3.5px] rounded-full bg-foreground"
          style={{
            height: `${height * 100}%`,
            minHeight: 6,
            animationDelay: `${i * 90}ms`,
            animationPlayState: active ? "running" : "paused",
          }}
        />
      ))}
    </div>
  );
}
