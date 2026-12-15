// components/roles/permission-matrix.tsx

import {
  PERMISSION_MODULES,
  setModulePermissions,
  togglePermission,
} from "@/lib/cdpms/permissions";
import { PermissionGroup } from "./permission-group";

interface PermissionMatrixProps {
  /** The permission keys being edited */
  value: string[];
  onChange: (next: string[]) => void;
  /** Locked roles (the Administrator) always keep every permission */
  locked?: boolean;
}

export function PermissionMatrix({ value, onChange, locked }: PermissionMatrixProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {PERMISSION_MODULES.map((m) => (
        <PermissionGroup
          key={m.id}
          module={m}
          granted={value}
          disabled={locked}
          onToggle={(action) => onChange(togglePermission(value, m, action))}
          onToggleAll={(on) => onChange(setModulePermissions(value, m, on))}
        />
      ))}
    </div>
  );
}
