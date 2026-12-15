import {
  LayoutDashboard,
  Target,
  ClipboardList,
  CheckCircle,
  Image as ImageIcon,
  BarChart3,
  FileSpreadsheet,
  Users,
  Shield,
  Bell,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  url: string;
  icon: LucideIcon;
  roles?: string[];
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const navigation: { groups: NavGroup[] } = {
  groups: [
    {
      label: "Main",
      items: [
        { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard, roles: ["Administrator", "Community Development Manager", "Community Development Officer", "Viewer"] },
      ],
    },
    {
      label: "Operations",
      items: [
        { title: "Planning", url: "/planning", icon: Target, roles: ["Administrator", "Community Development Manager", "Community Development Officer"] },
        { title: "Activities", url: "/activities", icon: ClipboardList, roles: ["Administrator", "Community Development Manager", "Community Development Officer"] },
        { title: "Approvals", url: "/approvals", icon: CheckCircle, roles: ["Administrator", "Community Development Manager"] },
        { title: "Evidence", url: "/evidence", icon: ImageIcon, roles: ["Administrator", "Community Development Manager", "Community Development Officer"] },
        { title: "Performance", url: "/performance", icon: BarChart3, roles: ["Administrator", "Community Development Manager", "Community Development Officer"] },
        { title: "Reports", url: "/reports", icon: FileSpreadsheet, roles: ["Administrator", "Community Development Manager", "Community Development Officer"] },
      ],
    },
    {
      label: "Supervisor",
      items: [
        { title: "Supervisor Dashboard", url: "/supervisor", icon: LayoutDashboard, roles: ["Administrator", "Community Development Manager"] },
      ],
    },
    {
      label: "Administration",
      items: [
        { title: "Users", url: "/users", icon: Users, roles: ["Administrator"] },
        { title: "Roles & Permissions", url: "/roles", icon: Shield, roles: ["Administrator"] },
      ],
    },
    {
      label: "System",
      items: [
        { title: "Notifications", url: "/notifications", icon: Bell, roles: ["Administrator", "Community Development Manager", "Community Development Officer", "Viewer"] },
        { title: "Settings", url: "/settings", icon: Settings, roles: ["Administrator", "Community Development Manager", "Community Development Officer", "Viewer"] },
      ],
    },
  ],
};
