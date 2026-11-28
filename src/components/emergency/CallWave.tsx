const BARS = [0.15, 0.35, 0.75, 0.5, 0.6, 1, 0.6, 0.4, 0.5, 0.25, 0.15];

/** Animated "voice" waveform shown while the call is active. */
export function CallWave({ active = true }: { active?: boolean }) {
  return (
    <div className="flex h-24 items-center justify-center gap-2.5">
      {BARS.map((height, i) => (
        <span
          key={i}
          className="call-wave-bar w-1.5 rounded-full bg-foreground"
          style={{
            height: `${height * 100}%`,
            animationDelay: `${i * 90}ms`,
            animationPlayState: active ? "running" : "paused",
          }}
        />
      ))}
    </div>
  );
}
