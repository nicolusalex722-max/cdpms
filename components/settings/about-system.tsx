// components/settings/about-system.tsx

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { aboutInfo } from "@/lib/cdpms/settings";
import { InfoItem, InfoList, SettingsCard } from "./settings-card";

export function AboutSystem() {
  return (
    <SettingsCard title="About System">
      <InfoList>
        <div className="sm:col-span-2">
          <InfoItem label="Application">{aboutInfo.application}</InfoItem>
        </div>
        <InfoItem label="Version">{aboutInfo.version}</InfoItem>
        <InfoItem label="Developer">{aboutInfo.developer}</InfoItem>
        <InfoItem label="License">{aboutInfo.license}</InfoItem>
        <InfoItem label="Tech Stack">
          <ul className="flex flex-wrap gap-1.5">
            {aboutInfo.stack.map((t) => (
              <li key={t} className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">{t}</li>
            ))}
          </ul>
        </InfoItem>
      </InfoList>

      <div className="flex flex-wrap gap-2 border-t pt-5">
        {aboutInfo.links.map((l) => (
          <Button key={l.label} variant="outline" size="sm" asChild>
            <Link href={l.href}>{l.label}</Link>
          </Button>
        ))}
      </div>
    </SettingsCard>
  );
}
