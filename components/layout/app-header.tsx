"use client";

import { Suspense } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";

import { HeaderSearch } from "@/components/header/header-search";
import { HeaderActions } from "@/components/header/header-actions";
import { HeaderBreadcrumb } from "@/components/header/header-breadcrumb";
import { PageTitle } from "@/components/header/page-title";

interface AppHeaderProps {
  title?: string;
  description?: string;
  breadcrumb?: string[];
  period?: string;
}

export function AppHeader({
  title = "Dashboard",
  description = "Welcome to the dashboard",
  period = "FY 2025/2026 / Quarter 2",
}: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-card/85 px-6 backdrop-blur">
      <div className="flex items-center gap-4">
        <SidebarTrigger />

        <div className="flex flex-col gap-1">
          <PageTitle title={title} description={description} />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground md:inline-block">
          {period}
        </span>

        <Suspense fallback={<div className="w-full max-w-md md:block" />}>
          <HeaderSearch />
        </Suspense>
        <HeaderActions />
      </div>
    </header>
  );
}
