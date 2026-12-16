// components/supervisor-dashboard/quick-actions.tsx

import Link from "next/link";
import { Bell, ChartColumn, ClipboardCheck, FileText, Target, Users, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ACTIONS: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Approve Activities", href: "/approvals", icon: ClipboardCheck },
  { label: "View Reports", href: "/reports", icon: FileText },
  { label: "Manage Officers", href: "/users", icon: Users },
  { label: "Planning Module", href: "/planning", icon: Target },
  { label: "Performance Module", href: "/performance", icon: ChartColumn },
  { label: "Notifications", href: "/notifications", icon: Bell },
];

export function QuickActions({ pending = 0 }: { pending?: number }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Quick Actions</CardTitle>
      </CardHeader>

      <CardContent className="grid gap-2">
        {ACTIONS.map(({ label, href, icon: Icon }, i) => (
          <Button key={label} variant={i === 0 ? "default" : "outline"} className="justify-start" asChild>
            <Link href={href}>
              <Icon className="mr-2 h-4 w-4" />
              {label}
              {i === 0 && pending > 0 && (
                <span className="ml-auto rounded-full bg-primary-foreground/20 px-2 text-xs font-semibold tabular-nums">
                  {pending}
                </span>
              )}
            </Link>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
