'use client';

import * as React from 'react';
import Link from 'next/link';
import { ShieldCheck, Container, Settings, PackageArrowBendUpLeft, Layers, Eye, WarehouseArrowUp, Undo2, LayersArrowUp, Forklift, Cuboid, Box, LayersArrowDown, ArrowDownFromLine, DoorOpen, DoorClosedCog, DoorClosed, SquareArrowLeftExit, SquareArrowRightEnter, ChartNoAxesCombined } from 'lucide-react';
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
import { title } from 'process';

const data = {
  user: {
    name: 'Admin',
    email: 'admin@dpworld-djendjen.com',
    avatar: '/dp-world-logo.png',
    avatar2: '/dp-world-logo-dark.png',
  },
  navMain: [
    {
      title: 'ADMIN',
      url: '#',
      icon: <ShieldCheck />,
      isActive: false,
      items: [
        { title: 'Add User', url: '/Home/admin/Add-user' },
        { title: 'Users Management', url: '/Home/admin/users-management' },
      ],
    },
    {
      title: 'OPERATIONS',
      url: '#',
      icon: <Settings />,
      isActive: true,
      items: [
        { title: 'Stack Containers', url: '/Home/Operations/StackContainer', icon: <Container /> },
        { title: 'Moves', url: '/Home/Operations/Move', icon: <PackageArrowBendUpLeft /> },
        { title: 'House Keeping', url: '/Home/Operations/HouseKeeping', icon: <Layers /> },
        { title: 'Move to Visit', url: '/Home/Operations/MoveToVisit', icon: <WarehouseArrowUp /> },
        { title: 'Visits', url: '/Home/Operations/Visits' , icon: <Eye /> },
        { title: 'Return (CI-To Yard)', url: '/Home/Operations/Return-C-To-Yard', icon: <Undo2 /> },
        { title: 'Lift On', url: '/Home/Operations/LiftOn', icon: <LayersArrowUp /> },
        { title: 'Lift On RX', url: '/Home/Operations/LiftOnRx', icon: <Forklift />},
        { title: 'Lift Off Full', url: '/Home/Operations/LiftOffFull', icon: <ArrowDownFromLine /> },
        { title: 'Lift Off Empty', url: '/Home/Operations/LiftOffEmpty', icon: <LayersArrowDown /> },
        { title: 'Containers SSR', url: '/Home/Operations/ContainerSSR', icon: <Box /> },
        { title: 'Containers Flota', url: '/Home/Operations/ContainerFlota', icon: <Cuboid /> },
      ],
    },
{
      title: 'Gate',
      url: '#',
      icon: <DoorClosedCog />,
      isActive: false,
      items: [
        { title: 'Gate In', url: '/Home/Gate/Gate-in', icon: <SquareArrowRightEnter /> },
        { title: 'Gate Out', url: '/Home/Gate/Gate-out', icon: <SquareArrowLeftExit /> },
      ],
},

{
      title: 'Clients',
      url: '#',
      icon: <Container />,
      isActive: false,
      items: [
        { title: 'Containers', url: '/Home/clients/container', icon: <Container /> },
        { title: 'Reports', url: '/Home/clients/reports', icon: <ChartNoAxesCombined /> },
      ],
},
]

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
