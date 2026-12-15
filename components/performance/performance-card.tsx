// components/performance/performance-card.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PerformanceCardProps {
  title: string;
  value: string;
  description?: string;
}

export function PerformanceCard({ title, value, description }: PerformanceCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold tabular-nums">{value}</p>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </CardContent>
    </Card>
  );
}
