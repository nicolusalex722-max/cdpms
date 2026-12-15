// components/roles/delete-role-dialog.tsx

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { RoleRow } from "./types";

interface DeleteRoleDialogProps {
  /** The role to delete; the dialog is open while this is set. */
  role: RoleRow | null;
  onOpenChange: (open: boolean) => void;
  onConfirm: (role: RoleRow) => void;
}

export function DeleteRoleDialog({ role, onOpenChange, onConfirm }: DeleteRoleDialogProps) {
  const blocked = !!role && (role.builtIn || role.users > 0);

  return (
    <AlertDialog open={!!role} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        {role && (
          <>
            <AlertDialogHeader>
              <AlertDialogTitle>{blocked ? `${role.name} cannot be deleted` : `Delete ${role.name}?`}</AlertDialogTitle>
              <AlertDialogDescription>
                {role.builtIn
                  ? "Built-in roles are part of the system and cannot be deleted."
                  : role.users > 0
                    ? `${role.users} ${role.users === 1 ? "user still has" : "users still have"} this role. Give them another role in Users first.`
                    : "This permanently removes the role and its permission settings. No users are affected because nobody has it."}
              </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogCancel>{blocked ? "Close" : "Cancel"}</AlertDialogCancel>
              {!blocked && (
                <AlertDialogAction
                  className="bg-destructive text-white hover:bg-destructive/90"
                  onClick={() => onConfirm(role)}
                >
                  Delete role
                </AlertDialogAction>
              )}
            </AlertDialogFooter>
          </>
        )}
      </AlertDialogContent>
    </AlertDialog>
  );
}
