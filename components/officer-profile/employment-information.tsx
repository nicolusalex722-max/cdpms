// components/officer-profile/employment-information.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function EmploymentInformation() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Employment Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p><span className="text-muted-foreground">Employee Number:</span> EMP010</p>
        <p><span className="text-muted-foreground">Position:</span> Community Development Officer</p>
        <p><span className="text-muted-foreground">Department:</span> Community Development</p>
        <p><span className="text-muted-foreground">Office:</span> HQ</p>
        <p><span className="text-muted-foreground">Employment Date:</span> 2018-03-01</p>
        <p><span className="text-muted-foreground">Supervisor:</span> District Executive Director</p>
        <p><span className="text-muted-foreground">Current Role:</span> <Badge>Officer</Badge></p>
        <p><span className="text-muted-foreground">Account Status:</span> <Badge variant="default">Active</Badge></p>
      </CardContent>
    </Card>
  );
}
