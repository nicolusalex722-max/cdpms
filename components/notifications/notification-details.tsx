// components/notifications/notification-details.tsx

import Link from "next/link";
import { MailOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MODULE_ROUTE } from "@/lib/cdpms/notifications";
import { cn } from "@/lib/utils";
import { PRIORITY_ICON, PRIORITY_STYLE, TYPE_ICON } from "./notification-meta";
import type { NotificationItem } from "./types";

interface NotificationDetailsProps {
  item: NotificationItem | null;
  onOpenChange: (open: boolean) => void;
  onMarkUnread: (item: NotificationItem) => void;
}

export function NotificationDetails({ item, onOpenChange, onMarkUnread }: NotificationDetailsProps) {
  const Icon = item ? TYPE_ICON[item.type] : null;

  return (
    <Dialog open={!!item} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        {item && Icon && (
          <>
            <DialogHeader>
              <div className="flex items-start gap-3 pr-6">
                <span className={cn("rounded-lg p-2", PRIORITY_ICON[item.priority])}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="space-y-1">
                  <DialogTitle>{item.title}</DialogTitle>
                  <DialogDescription>{item.type}</DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <p className="text-sm">{item.message}</p>

            <Separator />

            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              <Item label="Date">{item.date} ({item.time})</Item>
              <Item label="Sender">{item.sender ?? "System"}</Item>
              <Item label="Priority">
                <Badge variant="outline" className={cn("font-semibold", PRIORITY_STYLE[item.priority])}>
                  {item.priority}
                </Badge>
              </Item>
              <Item label="Related module">{item.relatedModule ?? "None"}</Item>
            </dl>

            <div className="flex flex-wrap justify-end gap-2">
              {item.status === "Read" && (
                <Button variant="outline" size="sm" onClick={() => onMarkUnread(item)}>
                  <MailOpen className="mr-2 h-4 w-4" /> Mark as Unread
                </Button>
              )}
              {item.relatedModule && (
                <Button size="sm" asChild>
                  <Link href={MODULE_ROUTE[item.relatedModule]}>Open {item.relatedModule}</Link>
                </Button>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-medium">{children}</dd>
    </div>
  );
}
