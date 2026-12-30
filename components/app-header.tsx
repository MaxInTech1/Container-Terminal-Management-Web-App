"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight } from "lucide-react"

import { allNavItems } from "@/lib/navigation"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"

export function AppHeader() {
  const pathname = usePathname()
  const current = allNavItems.find((item) => item.href === pathname)

  return (
    <header className="sticky top-0 z-20 flex h-12 shrink-0 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur supports-backdrop-filter:bg-background/60">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-1 h-4" />
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
        <Link
          href="/"
          className="text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          DP World Djen Djen
        </Link>
        {current && current.href !== "/" && (
          <>
            <ChevronRight className="size-3 text-muted-foreground/60" />
            <span className="text-xs font-medium">{current.title}</span>
          </>
        )}
      </nav>
      <div className="ml-auto flex items-center gap-2">
        <Badge variant="outline" className="gap-1.5 font-normal">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Djen Djen · Shift A
        </Badge>
      </div>
    </header>
  )
}
