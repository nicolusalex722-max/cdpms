import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface QuickAction {
  label: string;
  icon?: LucideIcon;
  variant?: "default" | "outline" | "secondary";
  onClick?: () => void;
}

interface QuickActionCardProps {
  actions: QuickAction[];
}

export function QuickActionCard({ actions }: QuickActionCardProps) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <h3 className="mb-4 font-semibold">Quick Actions</h3>

      <div className="grid gap-3">
        {actions.map(({ label, icon: Icon, variant = "default", onClick }, index) => (
          <Button
            key={index}
            variant={index === 0 ? "default" : variant === "default" ? "outline" : variant}
            className="justify-start gap-2"
            onClick={onClick}
          >
            {Icon && <Icon className="h-4 w-4" />}
            {label}
          </Button>
        ))}
      </div>
    </div>
  );
}
