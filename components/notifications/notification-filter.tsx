// components/notifications/notification-filter.tsx
"use client";

import { RotateCcw, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  NOTIFICATION_PRIORITIES,
  NOTIFICATION_TYPES,
  type NotificationFilters,
} from "./types";

interface NotificationFilterProps {
  value: NotificationFilters;
  onChange: (next: NotificationFilters) => void;
  onReset: () => void;
  dirty: boolean;
}

export function NotificationFilter({ value, onChange, onReset, dirty }: NotificationFilterProps) {
  const set = <K extends keyof NotificationFilters>(key: K, v: NotificationFilters[K]) =>
    onChange({ ...value, [key]: v });

  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm md:flex-row md:items-center">
      <div className="relative flex-1">
        <Search aria-hidden className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          aria-label="Search notifications"
          placeholder="Search notifications..."
          className="pl-9"
          value={value.query}
          onChange={(e) => set("query", e.target.value)}
        />
      </div>

      <Select value={value.status} onValueChange={(v) => set("status", v as NotificationFilters["status"])}>
        <SelectTrigger aria-label="Filter by status" className="w-full md:w-36">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="inbox">Inbox</SelectItem>
          <SelectItem value="Unread">Unread</SelectItem>
          <SelectItem value="Read">Read</SelectItem>
          <SelectItem value="Archived">Archived</SelectItem>
        </SelectContent>
      </Select>

      <Select value={value.type} onValueChange={(v) => set("type", v as NotificationFilters["type"])}>
        <SelectTrigger aria-label="Filter by type" className="w-full md:w-52">
          <SelectValue placeholder="Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All types</SelectItem>
          {NOTIFICATION_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
        </SelectContent>
      </Select>

      <Select value={value.priority} onValueChange={(v) => set("priority", v as NotificationFilters["priority"])}>
        <SelectTrigger aria-label="Filter by priority" className="w-full md:w-36">
          <SelectValue placeholder="Priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All priorities</SelectItem>
          {NOTIFICATION_PRIORITIES.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
        </SelectContent>
      </Select>

      <Button variant="outline" size="icon" aria-label="Reset filters" disabled={!dirty} onClick={onReset}>
        <RotateCcw className="h-4 w-4" />
      </Button>
    </div>
  );
}
