// components/activities/activities-table.tsx

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ClipboardCheck, Eye, MoreHorizontal, Paperclip, Pencil, Send, Trash2 } from "lucide-react";
import { canReview, isEditable, quarterTarget } from "@/lib/cdpms/activities";
import { ActivityStatus } from "./activity-status";
import type { Activity } from "./types";

export interface ActivityHandlers {
  onView?: (a: Activity) => void;
  onEdit?: (a: Activity) => void;
  onSubmit?: (a: Activity) => void;
  onReview?: (a: Activity) => void;
  onDelete?: (a: Activity) => void;
}

const COLUMNS = ["Goal", "Quarter", "Quantity", "Status", "Updated", "Attachments"];

export function ActivitiesTable({ activities, ...h }: { activities: Activity[] } & ActivityHandlers) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-205 text-sm">
          <caption className="sr-only">Quarterly activity reports</caption>

          <thead>
            <tr className="bg-secondary text-secondary-foreground">
              {COLUMNS.map((c) => (
                <th key={c} scope="col" className="px-4 py-3 text-left font-semibold">{c}</th>
              ))}
              <th scope="col" className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {activities.map((a) => {
              const editable = isEditable(a.status);

              return (
                <tr key={a.id} className="border-b transition-colors last:border-0 even:bg-muted/40 hover:bg-accent/50">
                  <td className="max-w-xs px-4 py-3 font-medium">{a.goal}</td>
                  <td className="px-4 py-3 tabular-nums">Q{a.quarter}</td>
                  <td className="px-4 py-3 tabular-nums">
                    {a.quantity} <span className="text-muted-foreground">/ {quarterTarget(a.goalId, a.quarter)}</span>
                  </td>
                  <td className="px-4 py-3"><ActivityStatus status={a.status} /></td>
                  <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{a.updatedAt}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 tabular-nums text-muted-foreground">
                      <Paperclip aria-hidden className="h-3.5 w-3.5" /> {a.attachments}
                      <span className="sr-only">attachments</span>
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" aria-label={`Actions for ${a.goal}, quarter ${a.quarter}`}>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => h.onView?.(a)}>
                          <Eye className="mr-2 h-4 w-4" /> View
                        </DropdownMenuItem>
                        {editable && (
                          <>
                            <DropdownMenuItem onSelect={() => h.onEdit?.(a)}>
                              <Pencil className="mr-2 h-4 w-4" /> Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => h.onSubmit?.(a)}>
                              <Send className="mr-2 h-4 w-4" /> Submit
                            </DropdownMenuItem>
                          </>
                        )}
                        {canReview(a) && (
                          <DropdownMenuItem onSelect={() => h.onReview?.(a)}>
                            <ClipboardCheck className="mr-2 h-4 w-4" /> Review
                          </DropdownMenuItem>
                        )}
                        {a.status === "Draft" && (
                          <>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => h.onDelete?.(a)}>
                              <Trash2 className="mr-2 h-4 w-4" /> Delete draft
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
        Showing {activities.length} {activities.length === 1 ? "activity" : "activities"}
      </p>
    </div>
  );
}
