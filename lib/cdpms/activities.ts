// lib/cdpms/activities.ts

import { sampleGoals } from "./goals";
import { getProfile } from "./settings";
import { currentUser } from "./user";
import { userRows } from "./users";
import { assignedGoalIdsFor, assignmentFor, currentOfficer } from "@/components/goal-assignment/data";
import {
  DEFAULT_ACTIVITY_FILTERS,
  type Activity,
  type ActivityFilters,
  type ActivityFormValues,
  type ActivityStatusValue,
  type AttachmentFile,
} from "@/components/activities/types";

/* ---------- goal lookups (activities report against planning goals) ---------- */

export const goalOptions = sampleGoals.map((g) => ({ id: g.id, title: g.title }));
/**
 * Goals the signed-in officer may report activities against: the ones assigned to them.
 * Falls back to every goal for users who are not assignable officers.
 * `includeGoalId` keeps the goal of an activity that is being edited.
 */
export function goalOptionsForCurrentUser(includeGoalId?: string) {
  const officer = currentOfficer();
  if (!officer) return goalOptions;
  const ids = assignedGoalIdsFor(officer.id);
  if (ids.size === 0) return goalOptions;
  return goalOptions.filter((g) => ids.has(g.id) || g.id === includeGoalId);
}

export const goalOf = (goalId: string) => sampleGoals.find((g) => g.id === goalId);
export const quarterTarget = (goalId: string, quarter: number) =>
  goalOf(goalId)?.quarters.find((q) => q.quarter === quarter)?.target ?? 0;

/* ---------- workflow rules ---------- */

/** Only drafts and returned reports can be changed or (re)submitted. */
export const isEditable = (s: ActivityStatusValue) => s === "Draft" || s === "Returned";

/** Supervisors and administrators review, but never their own submissions. */
export const canReview = (a: Activity) =>
  a.status === "Submitted" &&
  (["Supervisor", "Administrator"] as string[]).includes(getProfile().role) &&
  a.author !== currentUser.shortName;

/** One report per goal per quarter (a rejected one may be redone). */
export const isDuplicate = (all: Activity[], goalId: string, quarter: number, ignoreId?: string) =>
  all.some((a) => a.id !== ignoreId && a.goalId === goalId && a.quarter === quarter && a.status !== "Rejected");

/* ---------- summaries and filters ---------- */

export function summarizeActivities(items: Activity[]) {
  const count = (s: ActivityStatusValue) => items.filter((a) => a.status === s).length;
  return {
    total: items.length,
    submitted: count("Submitted"),
    approved: count("Approved"),
    needsAction: count("Draft") + count("Returned"),
  };
}

export const isActivityFiltered = (f: ActivityFilters) =>
  (Object.keys(DEFAULT_ACTIVITY_FILTERS) as (keyof ActivityFilters)[]).some(
    (k) => f[k] !== DEFAULT_ACTIVITY_FILTERS[k],
  );

export function filterActivities(items: Activity[], f: ActivityFilters) {
  const q = f.query.trim().toLowerCase();
  return items.filter(
    (a) =>
      (!q || a.goal.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)) &&
      (f.status === "all" || a.status === f.status) &&
      (f.quarter === "all" || String(a.quarter) === f.quarter),
  );
}

/* ---------- mutations (pure; swap for API calls) ---------- */

const today = () =>
  new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

const entry = (action: string) => ({ date: today(), action, by: currentUser.shortName });

export function createActivity(v: ActivityFormValues, status: "Draft" | "Submitted"): Activity {
  const files: AttachmentFile[] = [];
  return {
    id: crypto.randomUUID(),
    goalId: v.goalId,
    assignmentId: assignmentFor(v.goalId, currentOfficer()?.id)?.id,
    goal: goalOf(v.goalId)?.title ?? "",
    quarter: v.quarter,
    status,
    updatedAt: today(),
    attachments: files.length,
    author: currentUser.shortName,
    quantity: v.quantity,
    description: v.description,
    achievements: v.achievements,
    challenges: v.challenges,
    remarks: v.remarks,
    files,
    timeline: [entry("Activity started"), entry(status === "Draft" ? "Draft saved" : "Submitted for review")],
  };
}

export function updateActivity(a: Activity, v: ActivityFormValues, status: "Draft" | "Submitted"): Activity {
  const resubmitted = a.status === "Returned" && status === "Submitted";
  return {
    ...a,
    ...v,
    goal: goalOf(v.goalId)?.title ?? a.goal,
    status,
    updatedAt: today(),
    reviewerComment: status === "Submitted" ? undefined : a.reviewerComment,
    timeline: [
      ...a.timeline,
      entry(status === "Draft" ? "Draft saved" : resubmitted ? "Resubmitted for review" : "Submitted for review"),
    ],
  };
}

export function transition(a: Activity, status: ActivityStatusValue, action: string, comment?: string): Activity {
  return {
    ...a,
    status,
    updatedAt: today(),
    reviewerComment: comment || a.reviewerComment,
    timeline: [...a.timeline, entry(action)],
  };
}

export function withFiles(a: Activity, files: AttachmentFile[], action: string): Activity {
  return { ...a, files, attachments: files.length, updatedAt: today(), timeline: [...a.timeline, entry(action)] };
}

/* ---------- sample data: built on the planning goals so the numbers agree ---------- */

const f = (id: string, name: string, size: string): AttachmentFile => ({ id, name, size });
const t = (date: string, action: string, by = "Nicolaus") => ({ date, action, by });

const base = {
  author: "Nicolaus",
  challenges: "",
  remarks: "",
};

/** Sample data — replace with API / database results. */
export const activityRows: Activity[] = [
  {
    ...base, id: "a1", goalId: "g1", assignmentId: "as1", goal: "Kusajili vikundi vya uzalishaji mali", quarter: 2, status: "Submitted", author: "Amina",
    updatedAt: "08 Dec 2025", attachments: 3, quantity: 9,
    description: "Mikutano ya uhamasishaji ilifanyika kwenye kata tano na vikundi vilisajiliwa.",
    achievements: "Vikundi 9 vimesajiliwa.", challenges: "Vikundi 2 vinasubiri nyaraka.", remarks: "Tunaelekea kufikia lengo.",
    files: [f("f1", "Group registration list.pdf", "420 KB"), f("f2", "Meeting minutes.pdf", "310 KB"), f("f3", "Community meeting.jpg", "2.1 MB")],
    timeline: [t("01 Dec 2025", "Activity started"), t("05 Dec 2025", "Draft saved"), t("08 Dec 2025", "Submitted for review")],
  },
  {
    ...base, id: "a2", goalId: "g3", assignmentId: "as2", goal: "Kutoa mafunzo ya ujasiriamali kwa vijana", quarter: 2, status: "Approved",
    updatedAt: "02 Dec 2025", attachments: 2, quantity: 3,
    description: "Mafunzo matatu ya ujasiriamali yalitolewa kwa vijana.",
    achievements: "Vijana 90 wamepata mafunzo.", remarks: "Lengo la robo limefikiwa.",
    files: [f("f4", "Attendance sheets.pdf", "540 KB"), f("f5", "Training session.jpg", "880 KB")],
    timeline: [t("20 Nov 2025", "Activity started"), t("25 Nov 2025", "Submitted for review"), t("02 Dec 2025", "Approved", "Amina")],
  },
  {
    ...base, id: "a3", goalId: "g4", assignmentId: "as3", goal: "Kufuatilia mikopo ya asilimia 10 ya halmashauri", quarter: 2, status: "Draft",
    updatedAt: "28 Nov 2025", attachments: 1, quantity: 3,
    description: "Ufuatiliaji wa marejesho ya mikopo kwa vikundi.", achievements: "", challenges: "Marejesho yamechelewa.",
    files: [f("f6", "Loan follow-up notes.pdf", "190 KB")],
    timeline: [t("26 Nov 2025", "Activity started"), t("28 Nov 2025", "Draft saved")],
  },
  {
    ...base, id: "a4", goalId: "g5", assignmentId: "as4", goal: "Kusimamia miradi ya maendeleo ya vijiji", quarter: 2, status: "Returned", author: "Joseph",
    updatedAt: "20 Nov 2025", attachments: 0, quantity: 1,
    description: "Usimamizi wa mradi mmoja wa kijiji.", achievements: "Mradi 1 umekaguliwa.", challenges: "Upungufu wa fedha.",
    reviewerComment: "Please attach the village project progress reports and explain the funding gap.",
    files: [],
    timeline: [t("10 Nov 2025", "Activity started"), t("14 Nov 2025", "Submitted for review"), t("20 Nov 2025", "Returned for changes", "Amina")],
  },
  {
    ...base, id: "a5", goalId: "g1", assignmentId: "as1", goal: "Kusajili vikundi vya uzalishaji mali", quarter: 1, status: "Approved",
    updatedAt: "12 Oct 2025", attachments: 2, quantity: 10,
    description: "Usajili wa vikundi robo ya kwanza.", achievements: "Vikundi 10 vimesajiliwa.", remarks: "Lengo limefikiwa.",
    files: [f("f7", "Q1 registration list.pdf", "390 KB"), f("f8", "Certificates.zip", "1.4 MB")],
    timeline: [t("01 Oct 2025", "Activity started"), t("08 Oct 2025", "Submitted for review"), t("12 Oct 2025", "Approved", "Amina")],
  },
  {
    ...base, id: "a6", goalId: "g5", assignmentId: "as4", goal: "Kusimamia miradi ya maendeleo ya vijiji", quarter: 1, status: "Rejected",
    updatedAt: "15 Oct 2025", attachments: 1, quantity: 2,
    description: "Usimamizi wa miradi ya vijiji robo ya kwanza.", achievements: "Miradi 2 imekaguliwa.",
    reviewerComment: "The figures do not match the field reports. Submit a new report for this quarter.",
    files: [f("f9", "Project visit notes.pdf", "260 KB")],
    timeline: [t("02 Oct 2025", "Activity started"), t("09 Oct 2025", "Submitted for review"), t("15 Oct 2025", "Rejected", "Amina")],
  },
];


/* ---------- detail page helpers ---------- */

export const getActivity = (id: string) => activityRows.find((a) => a.id === id) ?? null;

/** How complete the written report is, and what is still missing. */
export function reportCompleteness(a: Activity) {
  const checks: [string, boolean][] = [
    ["Description", a.description.trim().length >= 10],
    ["Achievements", !!a.achievements.trim()],
    ["Challenges", !!a.challenges.trim()],
    ["Remarks", !!a.remarks.trim()],
    ["Evidence", a.files.length > 0],
    ["Quantity", a.quantity > 0],
  ];
  const done = checks.filter(([, ok]) => ok).length;
  return {
    percent: Math.round((done / checks.length) * 100),
    missing: checks.filter(([, ok]) => !ok).map(([label]) => label),
  };
}

/** Who made the latest decision on this report, and when. */
export function reviewInfo(a: Activity) {
  const decided = [...a.timeline].reverse().find((e) => /approved|returned|rejected/i.test(e.action));
  if (!decided) return null;
  const person = userRows.find((u) => u.firstName === decided.by);
  return {
    reviewer: person ? `${person.firstName} ${person.lastName}` : (decided.by ?? "Supervisor"),
    date: decided.date,
  };
}
