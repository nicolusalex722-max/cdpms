// components/evidence/attachment-card.tsx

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
import { KIND_ICON, KIND_TINT } from "./file-kind";
import type { EvidenceItem } from "./types";

export interface EvidenceHandlers {
  onOpen?: (item: EvidenceItem) => void;
  onDownload?: (item: EvidenceItem) => void;
  onDelete?: (item: EvidenceItem) => void;
}

export function AttachmentCard({ item, onOpen, onDownload, onDelete }: { item: EvidenceItem } & EvidenceHandlers) {
  const Icon = KIND_ICON[item.kind];
  const showImage = item.kind === "image" && item.url;

  return (
    <article className="group relative overflow-hidden rounded-xl border bg-card shadow-sm transition-shadow hover:shadow-md">
      {/* The thumbnail is the main button; the menu sits beside it so controls are never nested. */}
      <button
        type="button"
        onClick={() => onOpen?.(item)}
        aria-label={`Preview ${item.name}`}
        className="block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className={cn("flex aspect-4/3 items-center justify-center", !showImage && KIND_TINT[item.kind])}>
          {showImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.url} alt="" loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <Icon aria-hidden className="h-10 w-10" />
          )}
        </span>
      </button>

      <div className="flex items-start gap-2 p-3">
        <div className="min-w-0 flex-1 space-y-1">
          <p className="truncate text-sm font-medium" title={item.name}>{item.name}</p>
          <p className="truncate text-xs text-muted-foreground" title={item.activity}>
            {item.activity}
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="tabular-nums">{item.size}</span>
            <span aria-hidden>&middot;</span>
            <span>Q{item.quarter}</span>
            <ActivityStatus status={item.activityStatus} />
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" aria-label={`Actions for ${item.name}`}>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => onOpen?.(item)}>
              <Eye className="mr-2 h-4 w-4" /> Preview
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => onDownload?.(item)}>
              <Download className="mr-2 h-4 w-4" /> Download
            </DropdownMenuItem>
            {canModify(item) && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => onDelete?.(item)}>
                  <Trash2 className="mr-2 h-4 w-4" /> Remove
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </article>
  );
}
