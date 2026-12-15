// components/officer-profile/profile-header.tsx

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Printer, FileDown, Pencil } from "lucide-react";

export function ProfileHeader() {
  return (
    <PageHeader
      title="John Mwakipesile"
      description="Community Development Officer · Community Development · HQ"
      actions={
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Pencil className="mr-2 h-4 w-4" /> Edit</Button>
          <Button variant="outline" size="sm"><Printer className="mr-2 h-4 w-4" /> Print</Button>
          <Button size="sm"><FileDown className="mr-2 h-4 w-4" /> Export</Button>
        </div>
      }
    />
  );
}
