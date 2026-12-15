// components/roles/permission-group.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { permKey, type PermissionModule } from "@/lib/cdpms/permissions";

interface PermissionGroupProps {
  module: PermissionModule;
  /** All permission keys currently granted */
  granted: string[];
  disabled?: boolean;
  onToggle: (action: string) => void;
  onToggleAll: (on: boolean) => void;
}

export function PermissionGroup({ module, granted, disabled, onToggle, onToggleAll }: PermissionGroupProps) {
  const count = module.actions.filter((a) => granted.includes(permKey(module.id, a))).length;
  const all = count === module.actions.length;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between gap-2 text-base">
          <span className="flex items-center gap-2">
            {module.actions.length > 1 && (
              <Checkbox
                id={`${module.id}-all`}
                aria-label={`Select all ${module.label} permissions`}
                checked={all ? true : count > 0 ? "indeterminate" : false}
                disabled={disabled}
                onCheckedChange={(v) => onToggleAll(v === true)}
              />
            )}
            {module.label}
          </span>
          <span className="text-xs font-normal tabular-nums text-muted-foreground">
            {count}/{module.actions.length}
          </span>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-2">
        {module.actions.map((a) => {
          const id = `${module.id}-${a}`;
          return (
            <div key={a} className="flex items-center space-x-2">
              <Checkbox
                id={id}
                checked={granted.includes(permKey(module.id, a))}
                disabled={disabled}
                onCheckedChange={() => onToggle(a)}
              />
              <Label htmlFor={id} className="font-normal">{a}</Label>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
