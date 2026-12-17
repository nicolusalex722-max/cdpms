import {
  Bell,
  Calendar,
  ChartColumn,
  ClipboardCheck,
  ClipboardList,
  FileSpreadsheet,
  Gauge,
  LayoutDashboard,
  Paperclip,
  Settings,
  ShieldCheck,
  UserRoundCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  url: string;
  icon: LucideIcon;
  /** Roles that see this item. Omit to show it to everyone. */
  roles?: string[];
}

const REVIEWERS = ["Supervisor", "Administrator"];

export const navigation: {
  main: NavItem[];
  secondary: NavItem[];
} = {
  main: [
    { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
    { title: "Planning", url: "/planning", icon: Calendar },
    { title: "Supervisor Dashboard", url: "/supervisor", icon: Gauge, roles: REVIEWERS },
    { title: "Goal Assignment", url: "/assignments", icon: UserRoundCheck },
    { title: "Activities", url: "/activities", icon: ClipboardList },
    { title: "Approvals", url: "/approvals", icon: ClipboardCheck, roles: REVIEWERS },
    { title: "Evidence", url: "/evidence", icon: Paperclip },
    { title: "Quarterly Reports", url: "/reports", icon: FileSpreadsheet },
    { title: "Performance", url: "/performance", icon: ChartColumn },
  ],

  secondary: [
    { title: "Notifications", url: "/notifications", icon: Bell },
    { title: "Users", url: "/users", icon: Users, roles: REVIEWERS },
    { title: "Roles & Permissions", url: "/roles", icon: ShieldCheck, roles: ["Administrator", "Supervisor"] },
    { title: "Settings", url: "/settings", icon: Settings },
  ],
};
