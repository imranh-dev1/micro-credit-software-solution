import AuthGuard from "@/components/auth/auth-guard";
import { TooltipProvider } from "@/components/ui/tooltip";
import React from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-svh w-full items-center justify-between gap-6">
      <TooltipProvider>
        <AuthGuard>{children}</AuthGuard>
      </TooltipProvider>
    </div>
  );
}
