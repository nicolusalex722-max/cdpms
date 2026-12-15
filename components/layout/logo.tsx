import { Landmark } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
        <Landmark className="h-5 w-5" />
      </div>

      <div className="leading-tight group-data-[collapsible=icon]:hidden">
        <h2 className="text-sm font-bold tracking-wide text-sidebar-foreground">
          CDPMS
        </h2>
        <p className="text-xs text-sidebar-foreground/65">
          Community Development
          <br />
          Performance Management
        </p>
      </div>
    </div>
  );
}
