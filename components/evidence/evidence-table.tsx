// components/evidence/evidence-table.tsx

import { Download, Eye, MoreHorizontal, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ActivityStatus } from "@/components/activities/activity-status";
import { canModify } from "@/lib/cdpms/evidence";
import { cn } from "@/lib/utils";
import type { EvidenceHandlers } from "./attachment-card";
import { KIND_ICON, KIND_TINT } from "./file-kind";
import { KIND_LABEL, type EvidenceItem } from "./types";

const COLUMNS = ["File", "Type", "Activity", "Quarter", "Size", "Uploaded", "Report status"];

export function EvidenceTable({ items, onOpen, onDownload, onDelete }: { items: EvidenceItem[] } & EvidenceHandlers) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-225 text-sm">
          <caption className="sr-only">Evidence files</caption>

          <thead>
            <tr className="bg-secondary text-secondary-foreground">
              {COLUMNS.map((c) => (
                <th key={c} scope="col" className="px-4 py-3 text-left font-semibold">{c}</th>
              ))}
              <th scope="col" className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {items.map((i) => {
              const Icon = KIND_ICON[i.kind];

              return (
                <tr key={i.id} className="border-b transition-colors last:border-0 even:bg-muted/40 hover:bg-accent/50">
                  <td className="px-4 py-3">
                    <button type="button" onClick={() => onOpen?.(i)} className="flex items-center gap-3 text-left font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <span className={cn("rounded-lg p-2", KIND_TINT[i.kind])}>
                        <Icon aria-hidden className="h-4 w-4" />
                      </span>
                      {i.name}
                    </button>
                  </td>
                  <td className="px-4 py-3">{KIND_LABEL[i.kind]}</td>
                  <td className="max-w-xs truncate px-4 py-3" title={i.activity}>{i.activity}</td>
                  <td className="px-4 py-3 tabular-nums">Q{i.quarter}</td>
                  <td className="px-4 py-3 tabular-nums">{i.size}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                    {i.uploadedBy}, {i.date}
                  </td>
                  <td className="px-4 py-3"><ActivityStatus status={i.activityStatus} /></td>
                  <td className="px-4 py-3 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" aria-label={`Actions for ${i.name}`}>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => onOpen?.(i)}>
                          <Eye className="mr-2 h-4 w-4" /> Preview
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => onDownload?.(i)}>
                          <Download className="mr-2 h-4 w-4" /> Download
                        </DropdownMenuItem>
                        {canModify(i) && (
                          <>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => onDelete?.(i)}>
                              <Trash2 className="mr-2 h-4 w-4" /> Remove
                            </DropdownMenuItem>
                          </>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="border-t bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
        Showing {items.length} {items.length === 1 ? "file" : "files"}
      </p>
    </div>
  );
}
