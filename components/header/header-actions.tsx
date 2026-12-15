import { ThemeToggle } from "@/components/shared/theme-toggle";
import { NotificationsMenu } from "./notifications-menu";
// Header uses the compact avatar menu; the sidebar footer has its own NavUser.
import { NavUser } from "@/components/shared/nav-user";

export function HeaderActions() {
  return (
    <div className="flex items-center gap-1.5">
      <ThemeToggle />
      <NotificationsMenu />
      <NavUser />
    </div>
  );
}
