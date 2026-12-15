// components/officer-profile/profile-avatar.tsx

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function ProfileAvatar() {
  return (
    <Avatar className="h-20 w-20">
      <AvatarFallback>JM</AvatarFallback>
    </Avatar>
  );
}
