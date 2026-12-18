import { Suspense } from "react";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppHeader } from "@/components/layout/app-header";

import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";

function SidebarFallback() {
  return (
    <aside className="w-(--sidebar-width-icon) bg-sidebar text-sidebar-foreground">
      <div className="h-16 p-4" />
      <nav className="flex-1 p-2 space-y-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-8 w-24 rounded-md bg-sidebar-accent/50" />
        ))}
      </nav>
    </aside>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>

      <Suspense fallback={<SidebarFallback />}>
        <AppSidebar />
      </Suspense>

      <SidebarInset>

        <AppHeader />

        <main className="flex-1 min-w-0 p-6 bg-background text-foreground min-h-screen">

          {children}

        </main>

      </SidebarInset>

    </SidebarProvider>
  );
}