// components/goal-assignment/data.ts
//
// Goal Assignment data layer: mock data (replace with API / database results).
// Sources of truth: goals come from Planning (`sampleGoals`), officers come
// from Users (`userRows`, officer roles only). Relationship:
// Goal (Planning) -> GoalAssignment -> Activities.

import { sampleGoals } from "@/lib/cdpms/goals";
import type { Goal } from "@/components/planning/types";
import { fullName, userRows } from "@/lib/cdpms/users";
import { currentUser } from "@/lib/cdpms/user";
import type { UserRow } from "@/components/users/types";
import {
  DEFAULT_ASSIGNMENT_FILTERS,
  type AssignmentStatusValue,
  type GoalAssignment,
  type GoalAssignmentFilters,
  type GoalAssignmentFormValues,
} from "./types";

/* ---------- assignable goals (Planning) ---------- */

export const assignableGoals: Goal[] = sampleGoals;

export const goalById = (goalId: string) => sampleGoals.find((g) => g.id === goalId);

/* ---------- assignable officers (Users) ---------- */

/** Roles that can receive goal assignments. */
export const OFFICER_ROLES: UserRow["role"][] = ["Community Development Officer", "Supervisor"];

/** Only active users with an officer role can be assigned goals. */
export const assignableOfficers: UserRow[] = userRows.filter(
  (u) => OFFICER_ROLES.includes(u.role) && u.status === "Active",
);

export const officerById = (officerId: string) => userRows.find((u) => u.id === officerId);

/** The signed-in officer's user row, if they are an assignable officer. */
export const currentOfficer = () =>
  assignableOfficers.find((u) => u.employeeId === currentUser.employeeId);

/* ---------- dates ---------- */

const today = () =>
  new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

/** "2025-07-01" -> "01 Jul 2025" (UTC so the day never shifts). */
export function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
}

/* ---------- summaries, filters, performance ---------- */

export function summarizeAssignments(items: GoalAssignment[]) {
  const count = (s: AssignmentStatusValue) => items.filter((a) => a.status === s).length;
  return {
    total: items.length,
    assigned: count("assigned"),
    inProgress: count("in-progress"),
    completed: count("completed"),
    overdue: count("overdue"),
  };
}

export const isAssignmentFiltered = (f: GoalAssignmentFilters) =>
  (Object.keys(DEFAULT_ASSIGNMENT_FILTERS) as (keyof GoalAssignmentFilters)[]).some(
    (k) => f[k] !== DEFAULT_ASSIGNMENT_FILTERS[k],
  );

export function filterAssignments(items: GoalAssignment[], f: GoalAssignmentFilters) {
  const q = f.query.trim().toLowerCase();
  return items.filter(
    (a) =>
      (!q ||
        a.goalTitle.toLowerCase().includes(q) ||
        a.officerName.toLowerCase().includes(q) ||
        a.department.toLowerCase().includes(q)) &&
      (f.status === "all" || a.status === f.status) &&
      (f.priority === "all" || a.priority === f.priority) &&
      (f.department === "all" || a.department === f.department),
  );
}

/**
 * Assigned vs completed goals per officer.
 * Named `assignmentPerformance` so it does not clash with `officerPerformance`
 * in lib/cdpms/supervisor.ts (which ranks officers by score).
 */
export function assignmentPerformance(items: GoalAssignment[], officerId: string) {
  const own = items.filter((a) => a.officerId === officerId);
  const completed = own.filter((a) => a.status === "completed").length;
  return {
    assigned: own.length,
    completed,
    performance: own.length ? Math.round((completed / own.length) * 100) : 0,
  };
}

/* ---------- rules ---------- */

/** One officer cannot hold the same goal twice. */
export const hasDuplicateAssignment = (
  items: GoalAssignment[],
  goalId: string,
  officerId: string,
  ignoreId?: string,
) => items.some((a) => a.id !== ignoreId && a.goalId === goalId && a.officerId === officerId);

/** Goal ids assigned to an officer. Activities can only be reported against these. */
export const assignedGoalIdsFor = (officerId: string, items: GoalAssignment[] = sampleAssignments) =>
  new Set(items.filter((a) => a.officerId === officerId).map((a) => a.goalId));

/** The assignment that links an officer to a goal, if there is one. */
export const assignmentFor = (goalId: string, officerId: string | undefined, items: GoalAssignment[] = sampleAssignments) =>
  officerId ? items.find((a) => a.goalId === goalId && a.officerId === officerId) : undefined;

/* ---------- mutations (pure; swap for API calls) ---------- */

export function createAssignment(v: GoalAssignmentFormValues): GoalAssignment {
  const goal = goalById(v.goalId);
  const officer = officerById(v.officerId);
  const date = today();
  return {
    id: crypto.randomUUID(),
    goalId: v.goalId,
    goalTitle: goal?.title ?? "",
    officerId: v.officerId,
    officerName: officer ? fullName(officer) : "",
    department: officer?.department ?? "",
    assignedBy: currentUser.name,
    target: v.target,
    startDate: v.startDate,
    deadline: v.deadline,
    priority: v.priority,
    status: "assigned",
    progress: 0,
    updatedAt: date,
    notes: v.notes,
    history: [
      {
        action: `Goal assigned to ${officer ? fullName(officer) : "officer"}`,
        date,
        by: currentUser.shortName,
      },
    ],
  };
}

export function updateAssignment(a: GoalAssignment, v: GoalAssignmentFormValues): GoalAssignment {
  const goal = goalById(v.goalId);
  const officer = officerById(v.officerId);
  return {
    ...a,
    goalId: v.goalId,
    goalTitle: goal?.title ?? a.goalTitle,
    officerId: v.officerId,
    officerName: officer ? fullName(officer) : a.officerName,
    department: officer?.department ?? a.department,
    target: v.target,
    startDate: v.startDate,
    deadline: v.deadline,
    priority: v.priority,
    notes: v.notes,
    updatedAt: today(),
    history: [...a.history, { action: "Assignment updated", date: today(), by: currentUser.shortName }],
  };
}

export function reassignAssignment(a: GoalAssignment, officerId: string): GoalAssignment {
  const officer = officerById(officerId);
  if (!officer) return a;
  return {
    ...a,
    officerId: officer.id,
    officerName: fullName(officer),
    department: officer.department,
    assignedBy: currentUser.name,
    updatedAt: today(),
    history: [
      ...a.history,
      { action: `Reassigned to ${fullName(officer)}`, date: today(), by: currentUser.shortName },
    ],
  };
}

/** First assignment for a goal. Used to link Activities to assignments. */
export const assignmentForGoal = (goalId: string, items: GoalAssignment[] = sampleAssignments) =>
  items.find((a) => a.goalId === goalId);

/* ---------- sample data ---------- */

const h = (action: string, date: string, by: string) => ({ action, date, by });

/** Sample data. Replace with API / database results. */
export const sampleAssignments: GoalAssignment[] = [
  {
    id: "as1",
    goalId: "g1",
    goalTitle: "Kusajili vikundi vya uzalishaji mali",
    officerId: "u1",
    officerName: "Nicolaus Zilibanda",
    department: "Community Development",
    assignedBy: "Amina Juma",
    target: 40,
    startDate: "2025-07-01",
    deadline: "2026-06-30",
    priority: "High",
    status: "in-progress",
    progress: 48,
    updatedAt: "08 Dec 2025",
    notes: "Vikundi 2 vinasubiri nyaraka.",
    history: [
      h("Goal assigned to Nicolaus Zilibanda", "01 Jul 2025", "Amina"),
      h("Q1 actuals updated (10 groups)", "12 Oct 2025", "Nicolaus"),
      h("Q2 actuals updated (9 groups)", "08 Dec 2025", "Nicolaus"),
    ],
  },
  {
    id: "as2",
    goalId: "g3",
    goalTitle: "Kutoa mafunzo ya ujasiriamali kwa vijana",
    officerId: "u1",
    officerName: "Nicolaus Zilibanda",
    department: "Community Development",
    assignedBy: "Amina Juma",
    target: 12,
    startDate: "2025-07-01",
    deadline: "2026-06-30",
    priority: "Medium",
    status: "in-progress",
    progress: 50,
    updatedAt: "02 Dec 2025",
    history: [
      h("Goal assigned to Nicolaus Zilibanda", "01 Jul 2025", "Amina"),
      h("Q2 training reported (3 sessions)", "02 Dec 2025", "Nicolaus"),
    ],
  },
  {
    // Assigned to Nicolaus (was Amina) because his Q1 and Q2 loan follow-up
    // activities are reported against this goal.
    id: "as3",
    goalId: "g4",
    goalTitle: "Kufuatilia mikopo ya asilimia 10 ya halmashauri",
    officerId: "u1",
    officerName: "Nicolaus Zilibanda",
    department: "Community Development",
    assignedBy: "Amina Juma",
    target: 24,
    startDate: "2025-07-01",
    deadline: "2026-06-30",
    priority: "High",
    status: "overdue",
    progress: 38,
    updatedAt: "28 Nov 2025",
    notes: "Marejesho yamechelewa.",
    history: [
      h("Goal assigned to Nicolaus Zilibanda", "01 Jul 2025", "Amina"),
      h("Q2 follow-up reported (3 groups)", "28 Nov 2025", "Nicolaus"),
    ],
  },
  {
    id: "as4",
    goalId: "g5",
    goalTitle: "Kusimamia miradi ya maendeleo ya vijiji",
    officerId: "u1",
    officerName: "Nicolaus Zilibanda",
    department: "Community Development",
    assignedBy: "Amina Juma",
    target: 16,
    startDate: "2025-07-01",
    deadline: "2026-06-30",
    priority: "Medium",
    status: "overdue",
    progress: 19,
    updatedAt: "20 Nov 2025",
    notes: "Upungufu wa fedha.",
    history: [
      h("Goal assigned to Nicolaus Zilibanda", "01 Jul 2025", "Amina"),
      h("Q2 project visit reported (1 project)", "20 Nov 2025", "Nicolaus"),
    ],
  },
  {
    id: "as5",
    goalId: "g2",
    goalTitle: "Kuandaa mpango kazi wa mwaka",
    officerId: "u2",
    officerName: "Amina Juma",
    department: "Planning",
    assignedBy: "Ali Hassan",
    target: 1,
    startDate: "2025-07-01",
    deadline: "2025-09-30",
    priority: "Low",
    status: "completed",
    progress: 100,
    updatedAt: "15 Jul 2025",
    history: [
      h("Goal assigned to Amina Juma", "01 Jul 2025", "Ali"),
      h("Assignment completed", "15 Jul 2025", "Amina"),
    ],
  },
  {
    id: "as6",
    goalId: "g6",
    goalTitle: "Tathmini ya utekelezaji wa mwisho wa mwaka",
    officerId: "u5",
    officerName: "Ali Hassan",
    department: "Health",
    assignedBy: "Amina Juma",
    target: 1,
    startDate: "2026-01-05",
    deadline: "2026-06-30",
    priority: "Low",
    status: "assigned",
    progress: 0,
    updatedAt: "01 Jul 2025",
    history: [h("Goal assigned to Ali Hassan", "01 Jul 2025", "Amina")],
  },
];

/** Look up a single assignment by id (mirrors `getActivity` / `getGoal`). */
export function getAssignment(assignmentId: string): GoalAssignment | undefined {
  return sampleAssignments.find((a) => a.id === assignmentId);
}
