// components/users/department-card.tsx

import { Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DepartmentSummary } from "./types";

interface DepartmentCardProps {
  department: DepartmentSummary;
  selected?: boolean;
  onSelect?: () => void;
}

/** A department tile. Clicking it filters the users table to that department. */
export function DepartmentCard({ department: d, selected, onSelect }: DepartmentCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "flex flex-col gap-3 rounded-xl border bg-card p-2 text-left shadow-sm transition-colors",
        "hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        selected && "border-primary bg-primary/5 ring-1 ring-primary/30",
      )}
    >
      <div className="flex item center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="rounded-lg bg-primary/10 p-2 text-primary">
            <Building2 className="h-4 w-4" />
          </span>
          <h3 className="font-semibold leading-tight">{d.name}</h3>
        </div>

        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-xs font-semibold",
            d.status === "Active" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground",
          )}
        >
          {d.status}
        </span>
      </div>

      <dl className="grid grid-cols-2 gap-2 text-sm">
        <div>
          <dt className="text-xs text-muted-foreground">Users</dt>
          <dd className="font-semibold tabular-nums">
            {d.users} <span className="text-xs font-normal text-muted-foreground">({d.activeUsers} active)</span>
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Manager</dt>
          <dd className="truncate font-medium">{d.manager ?? "Not assigned"}</dd>
        </div>
      </dl>
    </button>
  );
}

interface DepartmentGridProps {
  departments: DepartmentSummary[];
  selected: string;
  onSelect: (name: string) => void;
}

export function DepartmentGrid({ departments, selected, onSelect }: DepartmentGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {departments.map((d) => (
        <DepartmentCard
          key={d.name}
          department={d}
          selected={selected === d.name}
          onSelect={() => onSelect(d.name)}
        />
      ))}
    </div>
  );
}
