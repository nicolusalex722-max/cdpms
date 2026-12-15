// components/planning/goal-progress.tsx

import { Meter } from "@/components/dashboard/meter";
import { TONE_TEXT, toneOf } from "@/lib/cdpms/report";
import { cn } from "@/lib/utils";

export function GoalProgress({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-2">
      <Meter value={value} className="w-24" />
      <span className={cn("w-12 text-xs font-semibold tabular-nums", TONE_TEXT[toneOf(value)])}>
        {value}%
      </span>
    </div>
  );
}
