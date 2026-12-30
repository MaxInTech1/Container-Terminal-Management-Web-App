"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { useAuth } from "@/components/auth-provider"
import { clearSessionCookie } from "@/lib/session"

/**
 * Second line of defense after proxy.ts: if there is no user saved in the
 * browser (for example, localStorage was cleared by hand), send them to login.
 */
export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const router = useRouter()

  React.useEffect(() => {
    if (!user) {
      clearSessionCookie()
      router.replace("/login")
    }
  }, [user, router])

  if (!user) return null

  return <>{children}</>
}
