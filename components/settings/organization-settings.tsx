// components/settings/organization-settings.tsx

import { organization } from "@/lib/cdpms/settings";
import { InfoItem, InfoList, SettingsCard } from "./settings-card";

export function OrganizationSettings() {
  return (
    <SettingsCard
      title="Organization"
      description="Managed by your administrator. These details appear on every report."
    >
      <InfoList>
        {organization.map((o) => (
          <InfoItem key={o.label} label={o.label}>{o.value}</InfoItem>
        ))}
      </InfoList>
    </SettingsCard>
  );
}
