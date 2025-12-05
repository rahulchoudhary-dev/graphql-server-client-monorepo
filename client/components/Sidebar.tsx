"use client";

import * as React from "react";
import {
  Bot,
  GalleryVerticalEnd,
  Settings2,
  SquareTerminal,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { NavMain } from "./ui/nav-main";
import { APP_NAME } from "@/constants";
import { getUser } from "@/lib/auth";
import dynamic from "next/dynamic";
const NavUser = dynamic<{ user: User }>(
  () => import("./ui/nav-user").then((mod) => mod.NavUser),
  { ssr: false }
);

export type User = {
  name: string;
  email: string;
  avatar: string;
};

const data = {
  navMain: [
    {
      title: "Employees",
      url: "#",
      icon: SquareTerminal,
      hasSubMenu: true,
      isActive: true,
      items: [
        {
          title: "List",
          url: "dashboard",
        },
      ],
    },
    {
      title: "About",
      url: "#",
      icon: Bot,
      items: [],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2,
      items: [],
    },
  ],
};

export default function AppSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const userData = getUser();

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="flex flex-row mt-4 mb-2">
        <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
          <GalleryVerticalEnd className="size-4" />
        </div>
        <div className="grid flex-1 text-left text-sm leading-tight">
          <span className="truncate font-medium">{APP_NAME}</span>
          <span className="truncate text-xs">Enterprise</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={userData} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
