import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type StatTone = "primary" | "gold" | "info" | "success" | "danger";

const ICON_TONE: Record<StatTone, string> = {
  primary: "bg-primary/10 text-primary",
  gold: "bg-gold/30 text-warning-ink",
  info: "bg-info/10 text-info",
  success: "bg-success/10 text-success",
  danger: "bg-destructive/10 text-destructive",
  };

interface StatCardProps {
  title: string;
  value: string;
  description?: string;
  icon: LucideIcon;
  tone?: StatTone;
}

export function StatCard({
  title,
  value,
  description,
  icon: Icon,
  tone = "primary",
}: StatCardProps) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <h2 className="mt-2 text-3xl font-bold tabular-nums">{value}</h2>
          {description && (
            <p className="mt-1 text-xs text-muted-foreground">{description}</p>
          )}
        </div>

        <div className={cn("rounded-lg p-3", ICON_TONE[tone])}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}
