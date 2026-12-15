"use client";

import Link from "next/link";
import { Bell } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { notificationItems } from "@/lib/cdpms/notifications";
import { cn } from "@/lib/utils";

// TODO: read from the same store / API as the Notifications page so counts stay in sync
const unreadItems = notificationItems.filter((n) => n.status === "Unread");

export function NotificationsMenu() {
  const unread = unreadItems.length;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label={unread ? `${unread} unread notifications` : "Notifications"}
        >
          <Bell size={20} />

          {unread > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-white ring-2 ring-card">
              {unread}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h3 className="font-semibold">Notifications</h3>
          {unread > 0 && <span className="text-xs text-muted-foreground">{unread} unread</span>}
        </div>

        {unread === 0 ? (
          <p className="px-4 py-6 text-center text-sm text-muted-foreground">
            You&apos;re all caught up. New report reminders and approvals will appear here.
          </p>
        ) : (
          <ul className="max-h-72 divide-y overflow-y-auto">
            {unreadItems.slice(0, 4).map((n) => (
              <li key={n.id} className="flex gap-3 px-4 py-3 text-sm">
                <span
                  aria-hidden
                  className={cn(
                    "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                    n.priority === "High" ? "bg-destructive" : "bg-primary",
                  )}
                />
                <div className="min-w-0">
                  <p className="font-medium">{n.title}</p>
                  <p className="line-clamp-2 text-xs text-muted-foreground">{n.message}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{n.time}</p>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="border-t p-2">
          <Button variant="ghost" size="sm" className="w-full" asChild>
            <Link href="/notifications">View all notifications</Link>
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
