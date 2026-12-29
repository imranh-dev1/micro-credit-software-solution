"use client";

import {
  Bell,
  ChevronDown,
  History,
  LayoutDashboard,
  LogOut,
  Settings,
  UserRound,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useLogout } from "@/hooks";

import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { UserRole } from "@/types";

type NavUserProps = {
  user: {
    name: string;
    email: string;
    profileImage: string;
    role: UserRole;
  };
};

const getInitials = (name: string) => {
  return (
    name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "U"
  );
};

export function NavUser({ user }: NavUserProps) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate: logout, isPending: isLoggingOut } = useLogout();

  const roleDashboard: Record<NavUserProps["user"]["role"], string> = {
    CEO: "/dashboard/ceo",
    ADMIN: "/dashboard/admin",
    BRANCH_MANAGER: "/dashboard/branch-manager",
    LOAN_OFFICER: "/dashboard/loan-officer",
  };

  const dashboardPath = roleDashboard[user.role];

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        queryClient.removeQueries({ queryKey: ["user"] });
        toast.success("Logged out successfully");
        router.replace("/login");
      },
      onError: (error) => {
        toast.error(error.message || "Could not log out. Please try again.");
      },
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="lg"
            className="group h-auto gap-2 rounded-xl border border-transparent px-2.5 py-1.5 transition-all duration-200 hover:border-border/60 hover:bg-accent/70 data-[state=open]:border-border/60 data-[state=open]:bg-accent"
          />
        }
      >
        <Avatar className="size-9 border border-border/70 shadow-sm transition-transform duration-200 group-hover:scale-105 h-10 w-10">
          <AvatarImage
            src={user.profileImage}
            alt={user.name}
            width={100}
            height={100}
            className="object-cover"
          />
          <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
            {getInitials(user.name)}
          </AvatarFallback>
        </Avatar>

        <div className="hidden min-w-0 flex-col items-start text-left sm:flex">
          <span className="max-w-32 truncate text-sm font-semibold leading-5">
            {user.name}
          </span>
          <span className="text-xs text-muted-foreground">My Account</span>
        </div>

        <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="w-64 overflow-hidden rounded-xl border border-border/70 p-1.5 shadow-xl shadow-black/5 duration-200 data-[side=bottom]:slide-in-from-top-2"
        side="bottom"
        align="end"
        sideOffset={8}
      >
        {/* Profile Header */}
        <DropdownMenuGroup>
          <DropdownMenuLabel className="p-2 font-normal ">
            <div className="flex items-center gap-3 ">
              <Avatar className="size-11 border border-border/70 shadow-sm">
                <AvatarImage
                  src={user.profileImage}
                  alt={user.name}
                  className="object-cover"
                />
                <AvatarFallback className="bg-primary/10 font-semibold text-primary">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>

              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="truncate text-sm font-semibold text-foreground">
                  {user.name}
                </span>

                <span className="truncate text-xs text-muted-foreground">
                  {user.email}
                </span>
              </div>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="my-1" />

        {/* Account Actions */}
        <DropdownMenuGroup>
          <DropdownMenuItem
            className="cursor-pointer gap-2.5 rounded-lg px-2.5 py-2 text-muted-foreground transition-colors duration-300 ease-in-out hover:bg-primary hover:text-foreground focus:bg-primary focus:text-foreground focus:**:text-foreground data-highlighted:bg-primary data-highlighted:text-foreground data-highlighted:**:text-foreground"
            onClick={() => router.push(dashboardPath)}
          >
            <LayoutDashboard className="size-4 text-muted-foreground transition-colors group-hover/dropdown-menu-item:text-foreground group-focus/dropdown-menu-item:text-foreground group-data-[highlighted]/dropdown-menu-item:text-foreground" />
            <span className="text-sm">Dashboard</span>
          </DropdownMenuItem>

          <DropdownMenuItem
            className="cursor-pointer gap-2.5 rounded-lg px-2.5 py-2 text-muted-foreground transition-colors duration-300 ease-in-out hover:bg-primary hover:text-foreground focus:bg-primary focus:text-foreground focus:**:text-foreground data-highlighted:bg-primary data-highlighted:text-foreground data-highlighted:**:text-foreground"
            onClick={() => router.push(`${dashboardPath}/my-profile`)}
          >
            <UserRound className="size-4 text-muted-foreground transition-colors group-hover/dropdown-menu-item:text-foreground group-focus/dropdown-menu-item:text-foreground group-data-[highlighted]/dropdown-menu-item:text-foreground" />
            <span className="text-sm">My Profile</span>
          </DropdownMenuItem>

          <DropdownMenuItem
            className="cursor-pointer gap-2.5 rounded-lg px-2.5 py-2 text-muted-foreground transition-colors duration-300 ease-in-out hover:bg-primary hover:text-foreground focus:bg-primary focus:text-foreground focus:**:text-foreground data-highlighted:bg-primary data-highlighted:text-foreground data-highlighted:**:text-foreground"
            onClick={() => router.push(`${dashboardPath}/activity-logs`)}
          >
            <History className="size-4 text-muted-foreground transition-colors group-hover/dropdown-menu-item:text-foreground group-focus/dropdown-menu-item:text-foreground group-data-[highlighted]/dropdown-menu-item:text-foreground" />
            <span className="text-sm">Activity History</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="my-1" />

        {/* Logout */}
        <DropdownMenuItem
          variant="destructive"
          disabled={isLoggingOut}
          onClick={handleLogout}
          className="cursor-pointer gap-2.5 rounded-lg px-2.5 py-2"
        >
          <LogOut className="size-4" />

          <span className="text-sm font-medium">
            {isLoggingOut ? "Logging out..." : "Log out"}
          </span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
