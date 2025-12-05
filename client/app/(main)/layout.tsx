"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import Sidebar from "@/components/Sidebar";
import { SiteHeader } from "@/components/SiteHeader";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        {" "}
        <SiteHeader />
        {children}
      </div>
    </SidebarProvider>
  );
}
