"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function HeaderSearch() {
  return (
    <div className="relative hidden w-full max-w-md md:block">
      <Search
        aria-hidden
        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        size={18}
      />

      <Input
        type="search"
        aria-label="Search activities, reports and officers"
        placeholder="Search activities, reports..."
        className="bg-muted/60 pl-10 focus-visible:bg-card"
      />
    </div>
  );
}
