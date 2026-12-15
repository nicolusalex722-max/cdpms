import { Meter } from "./meter";
import { TONE_TEXT, toneOf } from "@/lib/cdpms/report";
import { cn } from "@/lib/utils";

interface ProgressCardProps {
  title: string;
  value: number;
  description?: string;
}

export function ProgressCard({ title, value, description }: ProgressCardProps) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="font-semibold">{title}</h3>
        <span className={cn("text-2xl font-bold tabular-nums", TONE_TEXT[toneOf(value)])}>
          {value}%
        </span>
      </div>

      <Meter value={value} className="h-3" />

      {description && (
        <p className="mt-3 text-sm text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
