// components/users/delete-user-dialog.tsx

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { fullName } from "@/lib/cdpms/users";
import type { UserRow } from "./types";

interface DeleteUserDialogProps {
  /** The user to delete; the dialog is open while this is set. */
  user: UserRow | null;
  onOpenChange: (open: boolean) => void;
  onConfirm: (user: UserRow) => void;
}

export function DeleteUserDialog({ user, onOpenChange, onConfirm }: DeleteUserDialogProps) {
  return (
    <Dialog open={!!user} onOpenChange={onOpenChange}>
      <DialogContent>
        {user && (
          <>
            <DialogHeader>
              <DialogTitle>Delete {fullName(user)}?</DialogTitle>
              <DialogDescription>
                This removes the account for {user.employeeId} permanently. Reports they submitted stay in the
                system, but they will no longer be able to sign in.
              </DialogDescription>
            </DialogHeader>

            <p className="rounded-md bg-muted px-3 py-2 text-sm text-muted-foreground">
              Not sure? Deactivate the account instead. It can be turned back on at any time.
            </p>

            <DialogFooter>
              <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button variant="destructive" onClick={() => onConfirm(user)}>Delete user</Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
