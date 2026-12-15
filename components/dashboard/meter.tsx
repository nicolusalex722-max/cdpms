import { cn } from "@/lib/utils";
import { TONE_BAR, toneOf } from "@/lib/cdpms/report";

interface MeterProps {
  value: number;
  className?: string;
}

/** Status-coloured progress bar: green ≥ 90%, gold 50–89%, red < 50%. */
export function Meter({ value, className }: MeterProps) {
  const clamped = Math.max(0, Math.min(Number.isFinite(value) ? value : 0, 100));
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      className={cn("h-2 w-full overflow-hidden rounded-full bg-muted", className)}
    >
      <div
        className={cn("h-full rounded-full transition-[width]", TONE_BAR[toneOf(clamped)])}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
