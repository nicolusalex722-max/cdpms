"use client";

import { Suspense } from "react";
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

import { navigation, type NavItem } from "@/lib/navigation";

function NavGroupContentInner({
  label,
  items,
}: {
  label: string;
  items: NavItem[];
}) {
  const pathname = usePathname();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>
        {label}
      </SidebarGroupLabel>

      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => {
            const Icon = item.icon;

            const active =
              pathname === item.url ||
              pathname.startsWith(`${item.url}/`);

            return (
              <SidebarMenuItem key={item.url}>
                <SidebarMenuButton
                  asChild
                  isActive={active}
                  tooltip={item.title}
                >
                  <Link href={item.url}>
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

function NavGroup(props: { label: string; items: NavItem[] }) {
  return (
    <Suspense fallback={null}>
      <NavGroupContentInner {...props} />
    </Suspense>
  );
}

export function NavMain() {
  return (
    <>
      {navigation.groups.map((group) => (
        <NavGroup
          key={group.label}
          label={group.label}
          items={group.items}
        />
      ))}
    </>
  );
}