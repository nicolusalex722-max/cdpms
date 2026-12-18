// components/users/user-filter.tsx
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
import { DEPARTMENTS, USER_ROLES, USER_STATUSES, type UserFilters } from "./types";

interface UserFilterProps {
  value: UserFilters;
  onChange: (next: UserFilters) => void;
  onReset: () => void;
  dirty: boolean;
}

export function UserFilter({ value, onChange, onReset, dirty }: UserFilterProps) {
  const set = <K extends keyof UserFilters>(key: K, v: UserFilters[K]) => onChange({ ...value, [key]: v });

  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm md:flex-row md:flex-wrap md:items-center">
      <div className="relative flex-1 min-w-0 md:w-full">
        <Search aria-hidden className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          aria-label="Search users by name, email or employee ID"
          placeholder="Search name, email or employee ID..."
          className="pl-9"
          value={value.query}
          onChange={(e) => set("query", e.target.value)}
        />
      </div>

      <Select value={value.department} onValueChange={(v) => set("department", v)}>
        <SelectTrigger aria-label="Filter by department" className="w-full md:w-52">
          <SelectValue placeholder="Department" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All departments</SelectItem>
          {DEPARTMENTS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
        </SelectContent>
      </Select>

      <Select value={value.role} onValueChange={(v) => set("role", v as UserFilters["role"])}>
        <SelectTrigger aria-label="Filter by role" className="w-full md:w-56">
          <SelectValue placeholder="Role" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All roles</SelectItem>
          {USER_ROLES.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
        </SelectContent>
      </Select>

      <Select value={value.status} onValueChange={(v) => set("status", v as UserFilters["status"])}>
        <SelectTrigger aria-label="Filter by status" className="w-full md:w-36">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All statuses</SelectItem>
          {USER_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
        </SelectContent>
      </Select>

      <Button variant="outline" size="icon" aria-label="Reset filters" disabled={!dirty} onClick={onReset}>
        <RotateCcw className="h-4 w-4" />
      </Button>
    </div>
  );
}
