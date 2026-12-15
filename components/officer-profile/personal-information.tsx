// components/officer-profile/personal-information.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function PersonalInformation() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Personal Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p><span className="text-muted-foreground">Full Name:</span> John Mwakipesile</p>
        <p><span className="text-muted-foreground">Gender:</span> Male</p>
        <p><span className="text-muted-foreground">Date of Birth:</span> 1985-04-12</p>
        <p><span className="text-muted-foreground">National ID:</span> 19850412-12345-00001-12</p>
        <p><span className="text-muted-foreground">Phone:</span> +255700000001</p>
        <p><span className="text-muted-foreground">Email:</span> john@example.com</p>
        <p><span className="text-muted-foreground">Address:</span> Mbeya City</p>
        <p><span className="text-muted-foreground">Emergency Contact:</span> +255700000099</p>
      </CardContent>
    </Card>
  );
}
