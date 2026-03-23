import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import {
  BarChart3,
  CalendarPlus,
  ChevronDown,
  ChevronRight,
  Clock,
  CreditCard,
  Dumbbell,
  LayoutDashboard,
  UserCheck,
  UserX,
  Users,
} from "lucide-react";
import { useState } from "react";

interface NavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
  children?: { label: string; to: string; icon: React.ReactNode }[];
}

const navItems: NavItem[] = [
  { label: "Dashboard", to: "/", icon: <LayoutDashboard size={18} /> },
  {
    label: "Members",
    to: "/members",
    icon: <Users size={18} />,
    children: [
      {
        label: "Monthly Joined",
        to: "/members/monthly",
        icon: <CalendarPlus size={14} />,
      },
      {
        label: "Expiring Soon",
        to: "/members/expiring",
        icon: <Clock size={14} />,
      },
      { label: "Expired", to: "/members/expired", icon: <UserX size={14} /> },
      { label: "Inactive", to: "/members/inactive", icon: <UserX size={14} /> },
    ],
  },
  { label: "Plans", to: "/plans", icon: <CreditCard size={18} /> },
  { label: "Analytics", to: "/analytics", icon: <BarChart3 size={18} /> },
];

export function Sidebar() {
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>(["Members"]);

  const toggleExpand = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label],
    );
  };

  return (
    <aside className="flex h-screen w-64 flex-col bg-sidebar border-r border-sidebar-border">
      <div className="flex items-center gap-3 px-6 py-5 border-b border-sidebar-border">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
          <Dumbbell size={20} className="text-primary-foreground" />
        </div>
        <div>
          <span className="font-display text-lg font-bold text-foreground">
            GymFlex
          </span>
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
            Pro
          </p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          Navigation
        </p>
        {navItems.map((item) => {
          const isExpanded = expandedItems.includes(item.label);
          const isActive =
            item.to === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(item.to);

          return (
            <div key={item.label}>
              {item.children ? (
                <button
                  type="button"
                  onClick={() => toggleExpand(item.label)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors mb-0.5",
                    isActive
                      ? "text-primary font-medium"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                  )}
                >
                  <span className={isActive ? "text-primary" : ""}>
                    {item.icon}
                  </span>
                  <span className="flex-1 text-left">{item.label}</span>
                  {isExpanded ? (
                    <ChevronDown size={14} />
                  ) : (
                    <ChevronRight size={14} />
                  )}
                </button>
              ) : (
                <Link
                  to={item.to}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors mb-0.5",
                    isActive
                      ? "sidebar-item-active text-primary font-medium"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                  )}
                  data-ocid={`nav.${item.label.toLowerCase()}.link`}
                >
                  {item.icon}
                  {item.label}
                </Link>
              )}

              {item.children && isExpanded && (
                <div className="ml-4 mt-0.5 border-l border-border pl-3 space-y-0.5">
                  {item.children.map((child) => {
                    const childActive = location.pathname === child.to;
                    return (
                      <Link
                        key={child.to}
                        to={child.to}
                        className={cn(
                          "flex items-center gap-2 rounded-md px-3 py-1.5 text-xs transition-colors",
                          childActive
                            ? "text-primary font-medium bg-primary/10"
                            : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                        )}
                        data-ocid={`nav.${child.label.toLowerCase().replace(/ /g, "-")}.link`}
                      >
                        {child.icon}
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 text-primary">
            <UserCheck size={16} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              Admin
            </p>
            <p className="text-xs text-muted-foreground truncate">
              Gym Manager
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
