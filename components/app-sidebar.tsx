'use client';

import * as React from 'react';
import Link from 'next/link';
import { ShieldCheck, Container } from 'lucide-react';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from '@/components/ui/sidebar';

const data = {
  user: {
    name: 'Admin',
    email: 'admin@dpworld-djendjen.com',
    avatar: '/dp-world-logo.png',
  },
  navMain: [
    {
      title: 'ADMIN',
      url: '#',
      icon: <ShieldCheck />,
      isActive: false,
      items: [
        { title: 'Add User', url: '/Home/admin/add-user' },
        { title: 'Users Management', url: '/Home/admin/users-management' },
      ],
    },
    {
      title: 'OPERATIONS',
      url: '#',
      icon: <Container />,
      isActive: true,
      items: [
        { title: 'Stack Containers', url: '/Home/operations/stack-containers' },
        { title: 'Moves', url: '/Home/operations/moves' },
        { title: 'House Keeping', url: '/Home/operations/house-keeping' },
        { title: 'Move to Visit', url: '/Home/operations/move-to-visit' },
        { title: 'Visits', url: '/Home/operations/visits' },
        { title: 'Return (CI-To Yard)', url: '/Home/operations/return-yard' },
        { title: 'Lift On', url: '/Home/operations/lift-on' },
        { title: 'Lift On RX', url: '/Home/operations/lift-on-rx' },
        { title: 'Lift Off Full', url: '/Home/operations/lift-off-full' },
        { title: 'Lift Off Empty', url: '/Home/operations/lift-off-empty' },
        { title: 'Containers SSR', url: '/Home/operations/containers-ssr' },
        { title: 'Containers Flota', url: '/Home/operations/containers-flota' },
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/Home" />}>
              <img
                src="/dp-world-logo.png"
                alt="DP World"
                className="size-11 object-contain dark:hidden"
              />
              <img
                src="/dp-world-logo-dark.png"
                alt="DP World"
                className="hidden size-11 object-contain dark:block"
              />

              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">DP WORLD</span>
                <span className="truncate text-xs text-muted-foreground">
                  Djen Djen TOS
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
