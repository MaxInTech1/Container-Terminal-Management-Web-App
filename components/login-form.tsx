"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

/**
 * Demo sign-in: accepts any credentials and stores the operator name locally.
 * Replace handleSubmit with a real login request when you add a backend.
 */
export function LoginForm() {
  const router = useRouter()
  const { user, signIn } = useAuth()
  const [keepSignedIn, setKeepSignedIn] = React.useState(true)
  const [showResetHint, setShowResetHint] = React.useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    signIn(
      String(formData.get("operator") ?? "operator@djen-djen.local"),
      keepSignedIn
    )

    // Return to the page the user originally tried to open (proxy.ts sets ?next=).
    const next = new URLSearchParams(window.location.search).get("next")
    const destination =
      next && next.startsWith("/") && !next.startsWith("//") ? next : "/"
    router.replace(destination)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">
          Sign in to DP World Djen Djen
        </CardTitle>
        <CardDescription>
          Use your yard operator credentials to continue.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="operator">Operator ID or email</Label>
            <Input
              id="operator"
              name="operator"
              type="text"
              autoComplete="username"
              placeholder="operator@djen-djen.local"
              defaultValue={user?.email ?? ""}
              required
            />
          </div>

          <div className="grid gap-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Button
                type="button"
                variant="link"
                size="xs"
                className="text-muted-foreground"
                onClick={() => setShowResetHint((visible) => !visible)}
              >
                Forgot password?
              </Button>
            </div>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              required
            />
            {showResetHint && (
              <p className="text-muted-foreground">
                Contact your yard supervisor to reset credentials.
              </p>
            )}
          </div>

          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <Checkbox
              checked={keepSignedIn}
              onCheckedChange={(checked) => setKeepSignedIn(checked)}
            />
            Keep me signed in
          </label>

          <Button type="submit" size="lg">
            Sign in
          </Button>
        </form>
      </CardContent>

      <CardFooter className="justify-center border-t pt-4 text-muted-foreground">
        Demo mode — any credentials open the yard overview.
      </CardFooter>
    </Card>
  )
}
