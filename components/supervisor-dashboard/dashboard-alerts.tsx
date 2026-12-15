// components/supervisor-dashboard/dashboard-alerts.tsx

import Link from "next/link";
import { AlertTriangle, CheckCircle2, ChevronRight, Info, type LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DashboardAlert } from "@/lib/cdpms/supervisor";
import { cn } from "@/lib/utils";

const TONE: Record<DashboardAlert["tone"], { icon: LucideIcon; chip: string }> = {
  danger: { icon: AlertTriangle, chip: "bg-destructive/10 text-destructive" },
  warning: { icon: AlertTriangle, chip: "bg-gold/30 text-warning-ink" },
  info: { icon: Info, chip: "bg-info/10 text-info" },
};

export function DashboardAlerts({ alerts }: { alerts: DashboardAlert[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Needs Attention</CardTitle>
      </CardHeader>

      <CardContent>
        {alerts.length === 0 ? (
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <CheckCircle2 aria-hidden className="h-5 w-5 text-success" />
            All clear. Nothing needs your attention.
          </div>
        ) : (
          <ul className="space-y-2">
            {alerts.map((a) => {
              const { icon: Icon, chip } = TONE[a.tone];
              return (
                <li key={a.id}>
                  <Link
                    href={a.href}
                    className="group flex items-center gap-3 rounded-lg border p-3 text-sm transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className={cn("rounded-md p-1.5", chip)}>
                      <Icon aria-hidden className="h-4 w-4" />
                    </span>
                    <span className="flex-1">{a.text}</span>
                    <ChevronRight aria-hidden className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
