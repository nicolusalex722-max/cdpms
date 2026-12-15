// components/evidence/file-kind.ts

import { File, FileArchive, FileText, Image as ImageIcon, type LucideIcon } from "lucide-react";
import type { EvidenceKind } from "./types";

export const KIND_ICON: Record<EvidenceKind, LucideIcon> = {
  image: ImageIcon,
  document: FileText,
  archive: FileArchive,
  other: File,
};

/** Tile background and icon colour per kind. */
export const KIND_TINT: Record<EvidenceKind, string> = {
  image: "bg-info/10 text-info",
  document: "bg-primary/10 text-primary",
  archive: "bg-gold/30 text-warning-ink",
  other: "bg-muted text-muted-foreground",
};
