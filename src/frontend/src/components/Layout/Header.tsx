import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Bell, CheckCheck, LogOut, Search, UserPen } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface HeaderProps {
  title: string;
  search?: string;
  onSearchChange?: (v: string) => void;
}

const SAMPLE_NOTIFICATIONS = [
  {
    id: 1,
    text: "Rahul Sharma's membership expires in 3 days",
    time: "2 hours ago",
    color: "bg-yellow-400",
    read: false,
  },
  {
    id: 2,
    text: "New member Priya Patel joined today",
    time: "5 hours ago",
    color: "bg-green-400",
    read: false,
  },
  {
    id: 3,
    text: "5 memberships expiring this week",
    time: "Yesterday",
    color: "bg-orange-400",
    read: false,
  },
  {
    id: 4,
    text: "Monthly revenue target achieved! 🎉",
    time: "2 days ago",
    color: "bg-primary",
    read: false,
  },
  {
    id: 5,
    text: "Nikhil Joshi renewed Quarterly plan",
    time: "3 days ago",
    color: "bg-blue-400",
    read: true,
  },
];

export function Header({ title, search, onSearchChange }: HeaderProps) {
  const [notifications, setNotifications] = useState(SAMPLE_NOTIFICATIONS);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [adminName, setAdminName] = useState(
    () => localStorage.getItem("gym_admin_name") ?? "Admin",
  );
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(adminName);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleNotifOpen = (open: boolean) => {
    setNotifOpen(open);
  };

  const handleSaveName = () => {
    const trimmed = nameInput.trim() || "Admin";
    setAdminName(trimmed);
    localStorage.setItem("gym_admin_name", trimmed);
    setEditingName(false);
  };

  useEffect(() => {
    if (editingName && nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, [editingName]);

  const avatarInitials = adminName.slice(0, 2).toUpperCase();

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-card/50 px-6 backdrop-blur-sm">
      <h1 className="font-display text-xl font-bold text-foreground">
        {title}
      </h1>
      <div className="flex items-center gap-3">
        {onSearchChange !== undefined && (
          <div className="relative">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              value={search ?? ""}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search..."
              className="pl-9 w-64 h-9 bg-secondary border-border text-sm"
              data-ocid="header.search_input"
            />
          </div>
        )}

        {/* Notification Bell */}
        <DropdownMenu open={notifOpen} onOpenChange={handleNotifOpen}>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              data-ocid="header.notifications.button"
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary" />
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-80 bg-card border-border p-0"
            data-ocid="header.notifications.popover"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <span className="font-semibold text-sm text-foreground">
                Notifications
              </span>
              {unreadCount > 0 && (
                <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                  {unreadCount} new
                </span>
              )}
            </div>
            <div className="max-h-72 overflow-y-auto">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={`flex items-start gap-3 px-4 py-3 border-b border-border/50 hover:bg-secondary/50 transition-colors ${
                    n.read ? "opacity-60" : ""
                  }`}
                >
                  <span
                    className={`mt-1.5 h-2 w-2 flex-shrink-0 rounded-full ${n.color}`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground leading-snug">
                      {n.text}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {n.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-4 py-2">
              <Button
                variant="ghost"
                size="sm"
                className="w-full text-xs text-muted-foreground hover:text-foreground gap-2"
                onClick={markAllRead}
                data-ocid="header.notifications.mark_all_read.button"
              >
                <CheckCheck size={13} />
                Mark all read
              </Button>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Profile Avatar */}
        <DropdownMenu open={profileOpen} onOpenChange={setProfileOpen}>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              data-ocid="header.profile.button"
            >
              <Avatar className="h-8 w-8 cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all">
                <AvatarFallback className="bg-primary/20 text-primary text-xs font-bold">
                  {avatarInitials}
                </AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-64 bg-card border-border"
            data-ocid="header.profile.dropdown_menu"
          >
            <div className="px-4 py-3 border-b border-border">
              <p className="font-semibold text-sm text-foreground">
                {adminName}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                PowerFit India, Mumbai
              </p>
            </div>

            {editingName ? (
              <div className="px-3 py-3 space-y-2">
                <Input
                  ref={nameInputRef}
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSaveName();
                    if (e.key === "Escape") setEditingName(false);
                  }}
                  className="h-8 text-sm bg-secondary border-border"
                  placeholder="Enter display name"
                  data-ocid="header.profile.name.input"
                />
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1 h-7 text-xs bg-primary text-primary-foreground"
                    onClick={handleSaveName}
                    data-ocid="header.profile.save_button"
                  >
                    Save
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 h-7 text-xs"
                    onClick={() => setEditingName(false)}
                    data-ocid="header.profile.cancel_button"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="gap-2 cursor-pointer"
                  onClick={() => {
                    setNameInput(adminName);
                    setEditingName(true);
                  }}
                  data-ocid="header.profile.edit_name.button"
                >
                  <UserPen size={14} />
                  Edit Display Name
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="gap-2 cursor-pointer text-muted-foreground"
                  data-ocid="header.profile.logout.button"
                >
                  <LogOut size={14} />
                  Sign Out
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
