// lib/cdpms/dashboard.ts

import { TODAY, parseDate } from "./supervisor";
import { trendData } from "./performance";
import type { Activity } from "@/components/activities/types";

/* ---------- planned vs actual by quarter, from the same monthly series as the Performance page ---------- */

export interface QuarterPoint {
  label: string;
  planned: number;
  actual: number | null;
}

/** Quarter ends are Sep, Dec, Mar, Jun (every third month of the July to June year). */
export function quarterlyFromTrend(): QuarterPoint[] {
  return trendData
    .filter((_, i) => i % 3 === 2)
    .map((p, i) => ({ label: `Q${i + 1}`, planned: p.target, actual: p.actual }));
}

/* ---------- recent activity feed ---------- */

export interface FeedItem {
  title: string;
  time: string;
}

/** "Today", "Yesterday", "3 days ago", "2 weeks ago", or the date once it is older. */
export function relativeTime(date: string) {
  const days = Math.round((TODAY.getTime() - parseDate(date).getTime()) / 86_400_000);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  return date;
}

/** Latest timeline events across activities, newest first. Pass an author to see only their work. */
export function dashboardFeed(activities: Activity[], author?: string, limit = 5): FeedItem[] {
  return activities
    .filter((a) => !author || a.author === author)
    .flatMap((a) => a.timeline.map((e) => ({ e, a })))
    .map((x, i) => ({ ...x, i, at: parseDate(x.e.date).getTime() }))
    .sort((x, y) => y.at - x.at || y.i - x.i)
    .slice(0, limit)
    .map(({ e, a }) => ({ title: `${e.action}: ${a.goal}`, time: relativeTime(e.date) }));
}
