// components/settings/system-settings.tsx
"use client";

import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { isAdmin, systemInfo } from "@/lib/cdpms/settings";
import { cn } from "@/lib/utils";
import { InfoItem, InfoList, SettingRow, SettingsCard } from "./settings-card";
import type { SectionProps } from "./types";

export function SystemSettings({ notify }: SectionProps) {
  const admin = isAdmin();
  const [maintenance, setMaintenance] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const used = systemInfo.storageUsed;
  // Unlike progress, a fuller disk is worse
  const storageBar = used >= 90 ? "bg-destructive" : used >= 70 ? "bg-warning" : "bg-success";
  const dbOk = systemInfo.database === "Connected";

  return (
    <>
      <SettingsCard title="System" description="Health and configuration of this installation.">
        <InfoList>
          <InfoItem label="Application Version">{systemInfo.version}</InfoItem>
          <InfoItem label="Database Status">
            <Badge
              variant="outline"
              className={cn(
                "font-semibold",
                dbOk ? "border-success/30 bg-success/10 text-success" : "border-destructive/30 bg-destructive/10 text-destructive",
              )}
            >
              {systemInfo.database}
            </Badge>
          </InfoItem>
          <InfoItem label="Storage Usage">
            <div className="flex items-center gap-3">
              <div
                role="progressbar"
                aria-label="Storage used"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={used}
                className="h-2 w-32 overflow-hidden rounded-full bg-muted"
              >
                <div className={cn("h-full rounded-full", storageBar)} style={{ width: `${used}%` }} />
              </div>
              <span className="tabular-nums">{used}%</span>
            </div>
          </InfoItem>
          <InfoItem label="Last Backup">{systemInfo.lastBackup}</InfoItem>
          <InfoItem label="Timezone">{systemInfo.timezone}</InfoItem>
          <InfoItem label="Currency">{systemInfo.currency}</InfoItem>
        </InfoList>

        <div className="border-t pt-5">
          <SettingRow
            id="sys-maintenance"
            label="Maintenance Mode"
            description={
              admin
                ? "Signed-in users see a maintenance notice and cannot make changes."
                : "Only administrators can change this."
            }
          >
            <Switch
              id="sys-maintenance"
              checked={maintenance}
              disabled={!admin}
              onCheckedChange={(v) => (v ? setConfirmOpen(true) : (setMaintenance(false), notify("Maintenance mode turned off.")))}
            />
          </SettingRow>
        </div>
      </SettingsCard>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        destructive
        title="Turn on maintenance mode?"
        description="Everyone except administrators will be blocked from using CDPMS until you turn it off."
        confirmLabel="Turn on"
        onConfirm={() => {
          setMaintenance(true); // TODO: persist on the server
          notify("Maintenance mode turned on.", "warning");
        }}
      />
    </>
  );
}
