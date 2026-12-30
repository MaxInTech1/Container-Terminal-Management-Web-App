import type { Metadata } from "next"

import { Brand } from "@/components/brand"
import { LoginForm } from "@/components/login-form"

export const metadata: Metadata = {
  title: "Sign in — DP World Djen Djen",
}

/** Standalone sign-in screen: no sidebar, no marketing panel. */
export default function LoginPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted/30 p-6">
      <Brand />
      <LoginForm />
    </main>
  )
}
