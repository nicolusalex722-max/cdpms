// components/shared/notice.tsx

import { AlertTriangle, CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NoticeProps {
  tone?: "success" | "warning";
  children: React.ReactNode;
  onDismiss?: () => void;
}

/** Inline, dismissible status message for the result of an action. */
export function Notice({ tone = "success", children, onDismiss }: NoticeProps) {
  const Icon = tone === "success" ? CheckCircle2 : AlertTriangle;

  return (
    <div
      role="status"
      className={cn(
        "flex items-center gap-3 rounded-lg border px-4 py-3 text-sm",
        tone === "success"
          ? "border-success/30 bg-success/10"
          : "border-warning/50 bg-gold/25",
      )}
    >
      <Icon className={cn("h-4 w-4 shrink-0", tone === "success" ? "text-success" : "text-warning-ink")} />
      <span className="flex-1">{children}</span>
      {onDismiss && (
        <Button variant="ghost" size="icon" className="h-6 w-6" aria-label="Dismiss" onClick={onDismiss}>
          <X className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}
