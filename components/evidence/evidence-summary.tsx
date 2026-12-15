// components/evidence/evidence-summary.tsx

import { FileText, HardDrive, Image as ImageIcon, Paperclip } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { summarizeEvidence } from "@/lib/cdpms/evidence";
import type { EvidenceItem } from "./types";

export function EvidenceSummary({ items }: { items: EvidenceItem[] }) {
  const s = summarizeEvidence(items);

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Total Files" value={String(s.total)} description="Across all activities" icon={Paperclip} tone="primary" />
      <StatCard title="Photos" value={String(s.photos)} description="Field and event photos" icon={ImageIcon} tone="info" />
      <StatCard title="Documents" value={String(s.documents)} description="Registers, minutes, reports" icon={FileText} tone="success" />
      <StatCard title="Storage Used" value={s.storage} description="Evidence files only" icon={HardDrive} tone="gold" />
    </div>
  );
}
