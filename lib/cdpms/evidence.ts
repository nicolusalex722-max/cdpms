// lib/cdpms/evidence.ts

import { isEditable } from "./activities";
import { currentUser } from "./user";
import {
  DEFAULT_EVIDENCE_FILTERS,
  type EvidenceFilters,
  type EvidenceItem,
  type EvidenceKind,
} from "@/components/evidence/types";
import type { Activity } from "@/components/activities/types";

export const MAX_BYTES = 5 * 1024 * 1024;
export const ACCEPT = ".pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.jpg,.jpeg,.png,.gif,.webp,.zip";

const IMAGE = /\.(jpe?g|png|gif|webp)$/i;
const ARCHIVE = /\.(zip|rar|7z)$/i;
const DOCUMENT = /\.(pdf|docx?|xlsx?|csv|txt)$/i;
const ALLOWED = /\.(pdf|docx?|xlsx?|csv|txt|jpe?g|png|gif|webp|zip)$/i;

export const kindOf = (name: string): EvidenceKind =>
  IMAGE.test(name) ? "image" : ARCHIVE.test(name) ? "archive" : DOCUMENT.test(name) ? "document" : "other";

export function formatBytes(bytes: number) {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

/** "2.1 MB" to bytes, for sample data that stores sizes as text. */
function parseSize(size: string) {
  const [n, unit] = size.split(" ");
  return Math.round(parseFloat(n) * (unit === "MB" ? 1024 * 1024 : 1024));
}

/** Why a file cannot be uploaded, or null if it is fine. */
export function fileProblem(file: File): string | null {
  if (!ALLOWED.test(file.name)) return "This file type is not allowed.";
  if (file.size > MAX_BYTES) return "Larger than 5 MB.";
  return null;
}

/**
 * Evidence is not a separate dataset: it is the files attached to activity reports.
 * Deriving it keeps both views consistent.
 */
export function deriveEvidence(activities: Activity[]): EvidenceItem[] {
  return activities.flatMap((a) =>
    a.files.map((f) => ({
      id: f.id,
      name: f.name,
      size: f.size,
      bytes: parseSize(f.size),
      kind: kindOf(f.name),
      activityId: a.id,
      activity: a.goal,
      quarter: a.quarter,
      activityStatus: a.status,
      uploadedBy: a.author,
      date: a.updatedAt,
    })),
  );
}

const today = () =>
  new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export function createEvidence(file: File, activity: Activity): EvidenceItem {
  const kind = kindOf(file.name);
  return {
    id: crypto.randomUUID(),
    name: file.name,
    size: formatBytes(file.size),
    bytes: file.size,
    kind,
    activityId: activity.id,
    activity: activity.goal,
    quarter: activity.quarter,
    activityStatus: activity.status,
    uploadedBy: currentUser.shortName,
    date: today(),
    // TODO: upload `file` to storage and keep the returned URL instead
    url: URL.createObjectURL(file),
  };
}

/** Evidence on submitted or approved reports is locked so the record stays trustworthy. */
export const canModify = (item: EvidenceItem) => isEditable(item.activityStatus);

export function summarizeEvidence(items: EvidenceItem[]) {
  return {
    total: items.length,
    photos: items.filter((i) => i.kind === "image").length,
    documents: items.filter((i) => i.kind === "document").length,
    storage: formatBytes(items.reduce((s, i) => s + i.bytes, 0)),
  };
}

export const isEvidenceFiltered = (f: EvidenceFilters) =>
  (Object.keys(DEFAULT_EVIDENCE_FILTERS) as (keyof EvidenceFilters)[]).some(
    (k) => f[k] !== DEFAULT_EVIDENCE_FILTERS[k],
  );

export function filterEvidence(items: EvidenceItem[], f: EvidenceFilters) {
  const q = f.query.trim().toLowerCase();
  return items.filter(
    (i) =>
      (!q || i.name.toLowerCase().includes(q) || i.activity.toLowerCase().includes(q)) &&
      (f.kind === "all" || i.kind === f.kind) &&
      (f.quarter === "all" || String(i.quarter) === f.quarter) &&
      (f.activityId === "all" || i.activityId === f.activityId),
  );
}
