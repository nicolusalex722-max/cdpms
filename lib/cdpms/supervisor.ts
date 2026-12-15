// lib/cdpms/supervisor.ts
//
// Everything on the supervisor dashboard is derived from the other modules
// (activities, users, goals, reports), so its numbers always agree with theirs.

import { activityRows } from "./activities";
import { sampleGoals } from "./goals";
import { performanceRows, ratingOf, summarizePerformance } from "./performance";
import { reportRows } from "./reports";
import { fullName, userRows } from "./users";
import type { Activity } from "@/components/activities/types";
import type { PerfStatus } from "@/components/performance/types";

/**
 * "Today" for the sample data, which lives in December 2025.
 * Switch to `new Date()` once real data is connected.
 */
export const TODAY = new Date(2025, 11, 10);

const MONTHS: Record<string, number> = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };

/** "08 Dec 2025" to a Date. */
export function parseDate(s: string) {
  const [d, m, y] = s.split(" ");
  return new Date(Number(y), MONTHS[m] ?? 0, Number(d));
}

const OFFICER_ROLES = ["Community Development Officer", "Data Entry Officer"];
const officers = () => userRows.filter((u) => OFFICER_ROLES.includes(u.role));

/* ---------- summary cards ---------- */

export function supervisorMetrics(activities: Activity[]) {
  const o = officers();
  return {
    officers: o.length,
    activeOfficers: o.filter((u) => u.status === "Active").length,
    inProgress: activities.filter((a) => ["Draft", "Submitted", "Returned"].includes(a.status)).length,
    pending: activities.filter((a) => a.status === "Submitted").length,
    overall: summarizePerformance(performanceRows).overall,
    completedReports: reportRows.filter((r) => r.status === "Completed").length,
    overdueGoals: sampleGoals.filter((g) => g.status === "overdue").length,
  };
}

/* ---------- officers ---------- */

export interface OfficerPerfRow {
  rank: number;
  id: string;
  officer: string;
  department: string;
  /** Approved activity reports */
  completed: number;
  score: number;
  /** Approved share of decided reports, null when nothing has been decided yet */
  rate: number | null;
  status: PerfStatus;
}

export function officerPerformance(activities: Activity[]): OfficerPerfRow[] {
  return officers()
    .filter((u) => u.score !== null)
    .map((u) => {
      const mine = activities.filter((a) => a.author === u.firstName);
      const approved = mine.filter((a) => a.status === "Approved").length;
      const decided = mine.filter((a) => ["Approved", "Returned", "Rejected"].includes(a.status)).length;
      return {
        id: u.id,
        officer: fullName(u),
        department: u.department,
        completed: approved,
        score: u.score as number,
        rate: decided ? Math.round((approved / decided) * 100) : null,
        status: ratingOf(u.score as number),
      };
    })
    .sort((a, b) => b.score - a.score)
    .map((r, i) => ({ ...r, rank: i + 1 }));
}

/* ---------- trends ---------- */

export interface TrendMonth {
  month: string;
  submitted: number;
  approved: number;
}

const FY_MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Submitted and approved reports per month, counted from each activity's timeline. */
export function activityTrend(activities: Activity[]): TrendMonth[] {
  const data = FY_MONTHS.map((month) => ({ month, submitted: 0, approved: 0 }));

  for (const a of activities) {
    for (const e of a.timeline) {
      const slot = data[parseDate(e.date).getMonth() - 6]; // July is index 6
      if (!slot) continue;
      if (/submitted/i.test(e.action)) slot.submitted++;
      if (e.action === "Approved") slot.approved++;
    }
  }
  return data;
}

/* ---------- lists ---------- */

export function recentActivities(activities: Activity[], limit = 5) {
  return activities
    .filter((a) => a.status !== "Draft")
    .sort((a, b) => parseDate(b.updatedAt).getTime() - parseDate(a.updatedAt).getTime())
    .slice(0, limit);
}

export interface Deadline {
  id: string;
  name: string;
  due: string;
  remaining: string;
  days: number;
  priority: "High" | "Medium" | "Low";
}

const DEADLINES = [
  { id: "d1", name: "Quarter 2 report (Fomu Na. 3)", due: "31 Dec 2025" },
  { id: "d2", name: "Quarter 3 report", due: "31 Mar 2026" },
  { id: "d3", name: "Quarter 4 report", due: "30 Jun 2026" },
  { id: "d4", name: "Annual report 2025/2026", due: "15 Jul 2026" },
];

export function upcomingDeadlines(): Deadline[] {
  return DEADLINES.map((d) => {
    const days = Math.round((parseDate(d.due).getTime() - TODAY.getTime()) / 86_400_000);
    return {
      ...d,
      days,
      remaining: days < 0 ? `${-days} days overdue` : days === 0 ? "Due today" : `${days} days left`,
      priority: (days <= 14 ? "High" : days <= 60 ? "Medium" : "Low") as Deadline["priority"],
    };
  }).sort((a, b) => a.days - b.days);
}

/* ---------- alerts ---------- */

export interface DashboardAlert {
  id: string;
  tone: "danger" | "warning" | "info";
  text: string;
  href: string;
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function dashboardAlerts(activities: Activity[]): DashboardAlert[] {
  const pending = activities.filter((a) => a.status === "Submitted").length;
  const returned = activities.filter((a) => a.status === "Returned").length;
  const overdue = sampleGoals.filter((g) => g.status === "overdue").length;
  const reports = reportRows.filter((r) => r.status === "Pending").length;

  const alerts: DashboardAlert[] = [];
  if (pending) alerts.push({ id: "pending", tone: "warning", text: `${plural(pending, "activity is", "activities are")} waiting for approval`, href: "/approvals" });
  if (overdue) alerts.push({ id: "overdue", tone: "danger", text: `${plural(overdue, "goal is", "goals are")} overdue`, href: "/goals" });
  if (reports) alerts.push({ id: "reports", tone: "warning", text: `${plural(reports, "report is", "reports are")} not completed`, href: "/reports" });
  if (returned) alerts.push({ id: "returned", tone: "info", text: `${plural(returned, "activity was", "activities were")} returned to officers`, href: "/activities" });
  return alerts;
}

/** Sample data. Tag goals with a programme to calculate this from real results. */
export const programProgress = [
  { name: "Community Development Programs", completed: 12, pending: 3, progress: 80 },
  { name: "Women Development", completed: 8, pending: 2, progress: 70 },
  { name: "Youth Development", completed: 6, pending: 4, progress: 60 },
  { name: "Children Welfare", completed: 5, pending: 1, progress: 83 },
  { name: "Social Protection", completed: 4, pending: 2, progress: 67 },
];

