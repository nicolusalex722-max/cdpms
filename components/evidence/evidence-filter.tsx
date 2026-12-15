// components/evidence/evidence-filter.tsx
"use client";

import { LayoutGrid, List, RotateCcw, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  EVIDENCE_KINDS,
  KIND_LABEL,
  type EvidenceFilters,
  type EvidenceView,
} from "./types";

interface EvidenceFilterProps {
  value: EvidenceFilters;
  onChange: (next: EvidenceFilters) => void;
  onReset: () => void;
  dirty: boolean;
  activities: { id: string; label: string }[];
  view: EvidenceView;
  onViewChange: (view: EvidenceView) => void;
}

export function EvidenceFilter({ value, onChange, onReset, dirty, activities, view, onViewChange }: EvidenceFilterProps) {
  const set = <K extends keyof EvidenceFilters>(key: K, v: EvidenceFilters[K]) => onChange({ ...value, [key]: v });

  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm lg:flex-row lg:items-center">
      <div className="relative flex-1">
        <Search aria-hidden className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          aria-label="Search evidence by file or activity name"
          placeholder="Search files or activities..."
          className="pl-9"
          value={value.query}
          onChange={(e) => set("query", e.target.value)}
        />
      </div>

      <Select value={value.kind} onValueChange={(v) => set("kind", v as EvidenceFilters["kind"])}>
        <SelectTrigger aria-label="Filter by file type" className="w-full lg:w-36"><SelectValue placeholder="Type" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All types</SelectItem>
          {EVIDENCE_KINDS.map((k) => <SelectItem key={k} value={k}>{KIND_LABEL[k]}</SelectItem>)}
        </SelectContent>
      </Select>

      <Select value={value.quarter} onValueChange={(v) => set("quarter", v as EvidenceFilters["quarter"])}>
        <SelectTrigger aria-label="Filter by quarter" className="w-full lg:w-36"><SelectValue placeholder="Quarter" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All quarters</SelectItem>
          {(["1", "2", "3", "4"] as const).map((n) => <SelectItem key={n} value={n}>Q{n}</SelectItem>)}
        </SelectContent>
      </Select>

      <Select value={value.activityId} onValueChange={(v) => set("activityId", v)}>
        <SelectTrigger aria-label="Filter by activity" className="w-full lg:w-56"><SelectValue placeholder="Activity" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All activities</SelectItem>
          {activities.map((a) => <SelectItem key={a.id} value={a.id}>{a.label}</SelectItem>)}
        </SelectContent>
      </Select>

      <Button variant="outline" size="icon" aria-label="Reset filters" disabled={!dirty} onClick={onReset}>
        <RotateCcw className="h-4 w-4" />
      </Button>

      <div role="group" aria-label="View" className="flex rounded-lg border p-0.5">
        {([["gallery", LayoutGrid, "Gallery view"], ["list", List, "List view"]] as const).map(([v, Icon, label]) => (
          <Button
            key={v}
            variant="ghost"
            size="icon"
            aria-label={label}
            aria-pressed={view === v}
            onClick={() => onViewChange(v)}
            className={cn("h-8 w-8", view === v && "bg-secondary text-primary")}
          >
            <Icon className="h-4 w-4" />
          </Button>
        ))}
      </div>
    </div>
  );
}
