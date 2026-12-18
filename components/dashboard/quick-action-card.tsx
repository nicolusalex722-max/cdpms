import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface QuickAction {
  label: string;
  icon?: LucideIcon;
  /** Navigates when set; otherwise onClick runs */
  href?: string;
  onClick?: () => void;
}

interface QuickActionCardProps {
  actions: QuickAction[];
}

/** The first action is the primary one; the rest are outlined. */
export function QuickActionCard({ actions }: QuickActionCardProps) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <h3 className="mb-4 font-semibold">Quick Actions</h3>

      <div className="grid gap-3">
        {actions.map(({ label, icon: Icon, href, onClick }, index) => {
          const content = (
            <>
              {Icon && <Icon className="h-4 w-4" aria-hidden />}
              {label}
            </>
          );

          return (
            <Button
              key={label}
              variant={index === 0 ? "default" : "outline"}
              className="justify-start gap-2"
              asChild={!!href}
              onClick={href ? undefined : onClick}
            >
              {href ? <Link href={href}>{content}</Link> : content}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
