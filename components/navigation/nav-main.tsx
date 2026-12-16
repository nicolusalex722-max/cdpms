"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { getProfile } from "@/lib/cdpms/settings";
import { navigation, type NavItem } from "@/lib/navigation";

function NavGroup({ label, items }: { label: string; items: NavItem[] }) {
  const pathname = usePathname();

  // Show only what the signed-in role may open
  const role = getProfile().role;
  const visible = items.filter((i) => !i.roles || i.roles.includes(role));
  if (visible.length === 0) return null;

  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-sidebar-foreground/60">
        {label}
      </SidebarGroupLabel>

      <SidebarGroupContent>
        <SidebarMenu>
          {visible.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.url || pathname.startsWith(`${item.url}/`);

            return (
              <SidebarMenuItem key={item.url}>
                <SidebarMenuButton
                  asChild
                  isActive={active}
                  tooltip={item.title}
                  className="relative data-[active=true]:bg-sidebar-accent data-[active=true]:font-semibold data-[active=true]:text-sidebar-accent-foreground data-[active=true]:before:absolute data-[active=true]:before:left-0 data-[active=true]:before:top-1.5 data-[active=true]:before:h-[calc(100%-12px)] data-[active=true]:before:w-1 data-[active=true]:before:rounded-full data-[active=true]:before:bg-sidebar-primary"
                >
                  <Link href={item.url} aria-current={active ? "page" : undefined}>
                    <Icon className="size-4" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export function NavMain() {
  return (
    <>
      <NavGroup label="Main" items={navigation.main} />
      <NavGroup label="Administration" items={navigation.secondary} />
    </>
  );
}
