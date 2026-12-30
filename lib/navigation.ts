import { LayoutDashboard, type LucideIcon } from "lucide-react"

import { operationCatalog, operationGroups } from "@/lib/operation-catalog"
import { allOperations, operationHref } from "@/lib/operations"
import { countActive } from "@/lib/yard-queries"
import { sampleOperations } from "@/lib/yard-data"

/** One link in the sidebar (also used for the header breadcrumb). */
export type NavItem = {
  title: string
  href: string
  icon: LucideIcon
  badge?: string
}

export type NavGroup = {
  label: string
  items: NavItem[]
}

export const navigation: NavGroup[] = [
  {
    label: "Overview",
    items: [{ title: "Yard overview", href: "/", icon: LayoutDashboard }],
  },
  ...operationGroups.map((group) => ({
    label: group,
    items: allOperations
      .filter((operation) => operationCatalog[operation].group === group)
      .map((operation) => {
        const info = operationCatalog[operation]
        return {
          title: info.title,
          href: operationHref(operation),
          icon: info.icon,
          badge: String(countActive(sampleOperations, operation)),
        }
      }),
  })),
]

export const allNavItems: NavItem[] = navigation.flatMap((group) => group.items)
