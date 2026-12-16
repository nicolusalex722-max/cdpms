"use client";

import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";
import { navigation, type NavItem } from "@/lib/navigation";
import { getProfile } from "@/lib/cdpms/settings";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

function getAllNavItems(): NavItem[] {
  const role = getProfile().role;
  const allItems = [...navigation.main, ...navigation.secondary];
  return allItems.filter((item) => !item.roles || item.roles.includes(role));
}

export function HeaderSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const allNavItems = getAllNavItems();

  const filteredItems = allNavItems.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (url: string) => {
    router.push(url);
    setIsOpen(false);
    setSearchQuery("");
  };

  return (
    <div className="relative hidden w-full max-w-md md:block">
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className={cn(
              "w-full justify-start gap-2 bg-muted/60 focus-visible:bg-card",
              "h-9 px-3 text-sm"
            )}
            aria-label="Search menu items"
          >
            <Search className="size-4 text-muted-foreground shrink-0" />
            <span className="truncate flex-1 text-left">
              {searchQuery || "Search activities, reports, officers..."}
            </span>
            <ChevronDown className="size-4 text-muted-foreground shrink-0" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          className="w-72 p-0"
          align="end"
          sideOffset={4}
        >
          <Command>
            <CommandInput
              placeholder="Search menu items..."
              value={searchQuery}
              onValueChange={setSearchQuery}
              autoFocus
            />
            <CommandList>
              {filteredItems.length > 0 ? (
                <>
                  <CommandGroup heading="Main Navigation">
                    {navigation.main
                      .filter(
                        (item) =>
                          (!item.roles || item.roles.includes(getProfile().role)) &&
                          item.title.toLowerCase().includes(searchQuery.toLowerCase())
                      )
                      .map((item) => (
                        <CommandItem
                          key={item.url}
                          onSelect={() => handleSelect(item.url)}
                          className={cn(
                            "flex items-center gap-2",
                            pathname === item.url ||
                              pathname.startsWith(`${item.url}/`)
                              ? "bg-accent font-medium"
                              : ""
                          )}
                        >
                          <item.icon className="size-4" />
                          <span>{item.title}</span>
                        </CommandItem>
                      ))}
                  </CommandGroup>
                  <CommandGroup heading="Administration">
                    {navigation.secondary
                      .filter(
                        (item) =>
                          (!item.roles || item.roles.includes(getProfile().role)) &&
                          item.title.toLowerCase().includes(searchQuery.toLowerCase())
                      )
                      .map((item) => (
                        <CommandItem
                          key={item.url}
                          onSelect={() => handleSelect(item.url)}
                          className={cn(
                            "flex items-center gap-2",
                            pathname === item.url ||
                              pathname.startsWith(`${item.url}/`)
                              ? "bg-accent font-medium"
                              : ""
                          )}
                        >
                          <item.icon className="size-4" />
                          <span>{item.title}</span>
                        </CommandItem>
                      ))}
                  </CommandGroup>
                </>
              ) : (
                <CommandEmpty>No matching menu items found.</CommandEmpty>
              )}
            </CommandList>
          </Command>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
