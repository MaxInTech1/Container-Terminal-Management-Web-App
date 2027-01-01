"use client"
import Link from "next/link"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { HugeiconsIcon } from "@hugeicons/react"
import { UnfoldMoreIcon, SparklesIcon, CheckmarkBadgeIcon, CreditCardIcon, NotificationIcon, LogoutIcon } from "@hugeicons/core-free-icons"

export function NavUser({
  user,
}: {
  user: {
    avatar2: string
    name: string
    email: string
    avatar: string
  }
}) {
  const { isMobile } = useSidebar()
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger className="cursor-pointer"
            render={
              <SidebarMenuButton size="lg" className="aria-expanded:bg-muted" />
            }
          >
            <img className="h-8 w-auto rounded-none dark:hidden"
              src={user.avatar} alt={user.name}
            />
            <img className="hidden h-8 w-auto rounded-none dark:block"
              src={user.avatar2} alt={user.name}
            />
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">{user.name}</span>
              <span className="truncate text-xs">{user.email}</span>
            </div>
            <HugeiconsIcon icon={UnfoldMoreIcon} strokeWidth={2} className="ml-auto size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-fit"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className=" p-0 font-normal">
                <div className=" flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                  <img className="h-8 w-auto rounded-none dark:hidden"
                    src={user.avatar} alt={user.name}
                  />
                  <img className="hidden h-8 w-auto rounded-none dark:block"
                    src={user.avatar2} alt={user.name}
                  />
                  <div className="grid flex-1 text-left text-sm leading-tight width-full text-slate-950 dark:text-white">
                    <span className="font-medium">{user.name}</span>
                    <span className="text-xs">{user.email}</span>
                  </div>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />


            <DropdownMenuSeparator />



            <DropdownMenuGroup>
              <DropdownMenuItem className=" cursor-pointer "render={<Link href="/Home/profile" />}>
                <HugeiconsIcon icon={CheckmarkBadgeIcon} strokeWidth={2}  />
                Account
              </DropdownMenuItem>

              {/* <DropdownMenuItem>
                <HugeiconsIcon icon={NotificationIcon} strokeWidth={2} />
                Notifications
              </DropdownMenuItem> */}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem className=" cursor-pointer " render={<Link href="/login" />}>
              <HugeiconsIcon icon={LogoutIcon} strokeWidth={2} />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
