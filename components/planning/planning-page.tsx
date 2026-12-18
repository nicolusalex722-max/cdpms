// components/planning/planning-page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { DataTablePagination } from "@/components/shared/data-table-pagination";
import { PlanningStats } from "./planning-stats";
import { GoalFilter } from "./goal-filter";
import { GoalTable } from "./goal-table";
import { EmptyGoals } from "./empty-goals";
import { GoalForm } from "./goal-form";
import { createGoal, filterGoals, isFiltered } from "@/lib/cdpms/goals";
import { sampleGoals } from "./data";
import { DEFAULT_FILTERS, type Goal, type GoalFilters, type GoalFormValues } from "./types";

export function PlanningPage() {

  // TODO: replace local state with your API / server actions
  const [goals, setGoals] = useState<Goal[]>(sampleGoals);
  const [filters, setFilters] = useState<GoalFilters>(DEFAULT_FILTERS);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Goal | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const visible = useMemo(() => filterGoals(goals, filters), [goals, filters]);
  const paginatedGoals = useMemo(
    () => visible.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [visible, currentPage, pageSize],
  );
  const dirty = isFiltered(filters);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function handleSubmit(values: GoalFormValues) {
    if (editing) {
      setGoals((prev) =>
        prev.map((g) =>
          g.id === editing.id
            ? { ...g, title: values.title, annualTarget: values.annualTarget, quarter: values.quarter, remarks: values.remarks }
            : g,
        ),
      );
    } else {
      setGoals((prev) => [createGoal(values), ...prev]);
    }
  }

  function handleDelete(goal: Goal) {
    if (window.confirm(`Delete "${goal.title}"? This cannot be undone.`)) {
      setGoals((prev) => prev.filter((g) => g.id !== goal.id));
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Planning"
        description="Manage annual goals and quarterly targets."
        actions={
          <Button onClick={openCreate}>
            <Plus className="mr-2 h-4 w-4" /> New Goal
          </Button>
        }
      />

      {/* Stats reflect all goals; the filter only narrows the table below */}
      <PlanningStats goals={goals} />

      <GoalFilter
        value={filters}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_FILTERS)}
        dirty={dirty}
      />

      {paginatedGoals.length === 0 ? (
        <EmptyGoals
          filtered={goals.length > 0 && dirty}
          onCreate={openCreate}
          onReset={() => setFilters(DEFAULT_FILTERS)}
        />
      ) : (
        <>
          <GoalTable
            goals={paginatedGoals}
            onEdit={(g) => {
              setEditing(g);
              setFormOpen(true);
            }}
            onDelete={handleDelete}
          />

          <DataTablePagination
            totalCount={visible.length}
            pageSize={pageSize}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            recordLabel="goals"
          />
        </>
      )}

      <GoalForm
        open={formOpen}
        onOpenChange={setFormOpen}
        goal={editing}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
