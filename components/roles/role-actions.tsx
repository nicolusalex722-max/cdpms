// components/roles/role-actions.tsx

import { Copy, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RoleActionsProps {
  onEdit: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  /** Why Delete is unavailable, shown as a tooltip; omit when it is allowed */
  deleteBlockedReason?: string | null;
}

export function RoleActions({ onEdit, onDuplicate, onDelete, deleteBlockedReason }: RoleActionsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" onClick={onEdit}>
        <Pencil className="mr-2 h-4 w-4" /> Edit Role
      </Button>
      <Button variant="outline" size="sm" onClick={onDuplicate}>
        <Copy className="mr-2 h-4 w-4" /> Duplicate
      </Button>
      <Button
        variant="outline"
        size="sm"
        className="text-destructive hover:text-destructive"
        disabled={!!deleteBlockedReason}
        title={deleteBlockedReason ?? undefined}
        onClick={onDelete}
      >
        <Trash2 className="mr-2 h-4 w-4" /> Delete
      </Button>
    </div>
  );
}
