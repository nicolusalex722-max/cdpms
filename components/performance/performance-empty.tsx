// components/performance/performance-empty.tsx

import Link from "next/link";
import { BarChart3, SearchX } from "lucide-react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Button } from "@/components/ui/button";

interface PerformanceEmptyProps {
  /** True when data exists but the current filters hide it all. */
  filtered?: boolean;
  onReset?: () => void;
}

export function PerformanceEmpty({ filtered, onReset }: PerformanceEmptyProps) {
  const Icon = filtered ? SearchX : BarChart3;

  return (
    <Empty className="border bg-card">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>
          {filtered ? "No goals match your filters" : "Performance data is not available yet"}
        </EmptyTitle>
        <EmptyDescription>
          {filtered
            ? "Try a different search, quarter or status."
            : "Performance appears once annual goals are planned and quarterly results are recorded."}
        </EmptyDescription>
      </EmptyHeader>

      {filtered ? (
        <Button variant="outline" onClick={onReset}>Clear filters</Button>
      ) : (
        <Button asChild>
          <Link href="/goals">Go to Planning</Link>
        </Button>
      )}
    </Empty>
  );
}
