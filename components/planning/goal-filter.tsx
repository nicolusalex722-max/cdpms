// components/planning/goal-filter.tsx
"use client";

import { RotateCcw, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  FISCAL_YEARS,
  STATUS_LABEL,
  type GoalFilters,
  type GoalStatusValue,
} from "./types";

interface GoalFilterProps {
  value: GoalFilters;
  onChange: (next: GoalFilters) => void;
  onReset: () => void;
  dirty: boolean;
}

export function GoalFilter({ value, onChange, onReset, dirty }: GoalFilterProps) {
  const set = <K extends keyof GoalFilters>(key: K, v: GoalFilters[K]) =>
    onChange({ ...value, [key]: v });

  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm md:flex-row md:items-center">
      <div className="relative flex-1">
        <Search aria-hidden className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          aria-label="Search goals"
          placeholder="Search goals..."
          className="pl-9"
          value={value.query}
          onChange={(e) => set("query", e.target.value)}
        />
      </div>

      <Select value={value.status} onValueChange={(v) => set("status", v as GoalFilters["status"])}>
        <SelectTrigger aria-label="Filter by status" className="w-full md:w-40">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All statuses</SelectItem>
          {(Object.keys(STATUS_LABEL) as GoalStatusValue[]).map((s) => (
            <SelectItem key={s} value={s}>{STATUS_LABEL[s]}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={value.fiscalYear} onValueChange={(v) => set("fiscalYear", v)}>
        <SelectTrigger aria-label="Filter by financial year" className="w-full md:w-36">
          <SelectValue placeholder="Year" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All years</SelectItem>
          {FISCAL_YEARS.map((y) => (
            <SelectItem key={y} value={y}>{y}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={value.quarter} onValueChange={(v) => set("quarter", v as GoalFilters["quarter"])}>
        <SelectTrigger aria-label="Filter by quarter" className="w-full md:w-32">
          <SelectValue placeholder="Quarter" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All quarters</SelectItem>
          {(["1", "2", "3", "4"] as const).map((n) => (
            <SelectItem key={n} value={n}>Q{n}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button
        variant="outline"
        size="icon"
        aria-label="Reset filters"
        disabled={!dirty}
        onClick={onReset}
      >
        <RotateCcw className="h-4 w-4" />
      </Button>
    </div>
  );
}
