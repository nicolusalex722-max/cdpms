// components/notifications/notification-item.tsx

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Archive, ArchiveRestore, Check, Eye, MailOpen, MoreHorizontal, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { PRIORITY_ICON, PRIORITY_STYLE, TYPE_ICON } from "./notification-meta";
import type { NotificationItem as NItem } from "./types";

interface NotificationItemProps {
  item: NItem;
  onOpen?: (item: NItem) => void;
  onToggleRead?: (item: NItem) => void;
  onToggleArchive?: (item: NItem) => void;
  onDelete?: (item: NItem) => void;
}

export function NotificationItem({ item, onOpen, onToggleRead, onToggleArchive, onDelete }: NotificationItemProps) {
  const Icon = TYPE_ICON[item.type];
  const unread = item.status === "Unread";
  const archived = item.status === "Archived";

  return (
    <li
      className={cn(
        "relative flex items-start gap-2 rounded-xl border bg-card p-2 shadow-sm transition-shadow hover:shadow-md",
        unread && "border-primary/30 bg-primary/3",
        archived && "opacity-75",
      )}
    >
      {unread && <span aria-hidden className="absolute bottom-3 left-0 top-3 w-1 rounded-full bg-primary" />}

      {/* The row is one button; the menu sits beside it so interactive elements are never nested. */}
      <button
        type="button"
        onClick={() => onOpen?.(item)}
        className="flex flex-1 items-start gap-4 rounded-lg p-2 pl-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className={cn("mt-0.5 rounded-lg p-2", PRIORITY_ICON[item.priority])}>
          <Icon className="h-4 w-4" />
        </span>

        <span className="min-w-0 flex-1 space-y-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className={cn("text-sm", unread ? "font-semibold" : "font-medium")}>{item.title}</span>
            <Badge variant="outline" className={cn("font-semibold", PRIORITY_STYLE[item.priority])}>
              {item.priority}
            </Badge>
            {unread && <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-foreground">Unread</span>}
            {archived && <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">Archived</span>}
          </span>

          <span className="block text-sm text-muted-foreground">{item.message}</span>

          <span className="block text-xs text-muted-foreground">
            {item.type} &middot; {item.time}
            {item.sender ? ` from ${item.sender}` : ""}
          </span>
        </span>
      </button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" aria-label={`Actions for ${item.title}`}>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={() => onOpen?.(item)}>
            <Eye className="mr-2 h-4 w-4" /> View Details
          </DropdownMenuItem>

          {!archived && (
            <DropdownMenuItem onSelect={() => onToggleRead?.(item)}>
              {unread ? (
                <><Check className="mr-2 h-4 w-4" /> Mark as Read</>
              ) : (
                <><MailOpen className="mr-2 h-4 w-4" /> Mark as Unread</>
              )}
            </DropdownMenuItem>
          )}

          <DropdownMenuItem onSelect={() => onToggleArchive?.(item)}>
            {archived ? (
              <><ArchiveRestore className="mr-2 h-4 w-4" /> Restore to Inbox</>
            ) : (
              <><Archive className="mr-2 h-4 w-4" /> Archive</>
            )}
          </DropdownMenuItem>

          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => onDelete?.(item)}>
            <Trash2 className="mr-2 h-4 w-4" /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </li>
  );
}
