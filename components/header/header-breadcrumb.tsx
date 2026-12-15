"use client";

import { ChevronRight } from "lucide-react";

interface HeaderBreadcrumbProps {
  items: string[];
}

export function HeaderBreadcrumb({ items }: HeaderBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-1.5 text-sm text-muted-foreground">
        {items.map((item, index) => {
          const last = index === items.length - 1;

          return (
            <li key={`${item}-${index}`} className="flex items-center gap-1.5">
              <span
                aria-current={last ? "page" : undefined}
                className={last ? "font-medium text-primary" : undefined}
              >
                {item}
              </span>

              {!last && <ChevronRight size={14} aria-hidden />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
