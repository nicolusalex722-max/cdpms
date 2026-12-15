// components/reports/report-filter.tsx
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
import { FISCAL_YEARS } from "@/components/planning/types";
import { REPORT_STATUSES, REPORT_TYPES, type ReportFilters } from "./types";

interface ReportFilterProps {
  value: ReportFilters;
  onChange: (next: ReportFilters) => void;
  onReset: () => void;
  dirty: boolean;
}

export function ReportFilter({ value, onChange, onReset, dirty }: ReportFilterProps) {
  const set = <K extends keyof ReportFilters>(key: K, v: ReportFilters[K]) =>
    onChange({ ...value, [key]: v });

  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm md:flex-row md:items-center">
      <div className="relative flex-1">
        <Search aria-hidden className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          aria-label="Search reports"
          placeholder="Search reports..."
          className="pl-9"
          value={value.query}
          onChange={(e) => set("query", e.target.value)}
        />
      </div>

      <Select value={value.type} onValueChange={(v) => set("type", v as ReportFilters["type"])}>
        <SelectTrigger aria-label="Filter by type" className="w-full md:w-40"><SelectValue placeholder="Type" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All types</SelectItem>
          {REPORT_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
        </SelectContent>
      </Select>

      <Select value={value.year} onValueChange={(v) => set("year", v)}>
        <SelectTrigger aria-label="Filter by financial year" className="w-full md:w-36"><SelectValue placeholder="Year" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All years</SelectItem>
          {FISCAL_YEARS.map((y) => <SelectItem key={y} value={y}>{y}</SelectItem>)}
        </SelectContent>
      </Select>

      <Select value={value.quarter} onValueChange={(v) => set("quarter", v as ReportFilters["quarter"])}>
        <SelectTrigger aria-label="Filter by quarter" className="w-full md:w-32"><SelectValue placeholder="Quarter" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All quarters</SelectItem>
          {(["1", "2", "3", "4"] as const).map((n) => <SelectItem key={n} value={n}>Q{n}</SelectItem>)}
        </SelectContent>
      </Select>

      <Select value={value.status} onValueChange={(v) => set("status", v as ReportFilters["status"])}>
        <SelectTrigger aria-label="Filter by status" className="w-full md:w-36"><SelectValue placeholder="Status" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All statuses</SelectItem>
          {REPORT_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
        </SelectContent>
      </Select>

      <Button variant="outline" size="icon" aria-label="Reset filters" disabled={!dirty} onClick={onReset}>
        <RotateCcw className="h-4 w-4" />
      </Button>
    </div>
  );
}
