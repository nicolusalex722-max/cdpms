// components/evidence/types.ts

import type { ActivityStatusValue } from "@/components/activities/types";

export type EvidenceKind = "image" | "document" | "archive" | "other";

export const EVIDENCE_KINDS: EvidenceKind[] = ["image", "document", "archive", "other"];

export const KIND_LABEL: Record<EvidenceKind, string> = {
  image: "Photo",
  document: "Document",
  archive: "Archive",
  other: "Other",
};

/** One evidence file, linked to the activity report it supports. */
export interface EvidenceItem {
  id: string;
  name: string;
  /** Display size, e.g. "2.1 MB" */
  size: string;
  bytes: number;
  kind: EvidenceKind;
  activityId: string;
  /** Goal title of the activity */
  activity: string;
  quarter: 1 | 2 | 3 | 4;
  activityStatus: ActivityStatusValue;
  uploadedBy: string;
  date: string;
  /** Local preview/download URL for files uploaded in this session */
  url?: string;
}

export interface EvidenceFilters {
  query: string;
  kind: EvidenceKind | "all";
  quarter: "all" | "1" | "2" | "3" | "4";
  activityId: string | "all";
}

export const DEFAULT_EVIDENCE_FILTERS: EvidenceFilters = {
  query: "",
  kind: "all",
  quarter: "all",
  activityId: "all",
};

export type EvidenceView = "gallery" | "list";
