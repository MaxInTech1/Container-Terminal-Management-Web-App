"use client"

import { useRouter } from "next/navigation"
import { Check, ChevronsUpDown, LogOut } from "lucide-react"

import { useAuth } from "@/components/auth-provider"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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
} from "@/components/ui/sidebar"
import { getInitials } from "@/lib/format"
import { allOperations } from "@/lib/operations"

/** Bottom-of-sidebar account button and sign-out menu. */
export function SidebarUserMenu() {
  const router = useRouter()
  const { user, signOut } = useAuth()

  function handleSignOut() {
    signOut()
    router.push("/login")
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton size="lg" tooltip={user?.name ?? "Account"} />
            }
          >
            <Avatar size="sm">
              <AvatarFallback className="text-[0.625rem] font-semibold">
                {user ? getInitials(user.name) : "?"}
              </AvatarFallback>
            </Avatar>
            <div className="grid min-w-0 flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
              <span className="truncate font-medium">
                {user?.name ?? "Not signed in"}
              </span>
              <span className="truncate text-[0.625rem] text-sidebar-foreground/60">
                {user?.role ?? "Sign in to continue"}
              </span>
            </div>
            <ChevronsUpDown className="ml-auto size-3.5 opacity-60 group-data-[collapsible=icon]:hidden" />
          </DropdownMenuTrigger>

          <DropdownMenuContent side="top" align="start" className="min-w-52">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="grid gap-0.5">
                <span className="font-medium text-foreground">
                  {user?.name ?? "Guest"}
                </span>
                <span className="font-normal text-muted-foreground">
                  {user?.email ?? "No active session"}
                </span>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel className="font-normal text-muted-foreground">
                {user?.permissions?.length ?? 0} / {allOperations.length}{" "}
                operation permissions
              </DropdownMenuLabel>
              <DropdownMenuItem disabled>
                <Check />
                Djen Djen Terminal
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={handleSignOut}>
              <LogOut />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
