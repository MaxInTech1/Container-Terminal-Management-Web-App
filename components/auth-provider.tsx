"use client"

import * as React from "react"

import {
  clearUser,
  createDemoUser,
  getServerSessionSnapshot,
  getSessionSnapshot,
  readStoredUser,
  saveUser,
  subscribeToSession,
  type AuthUser,
} from "@/lib/session"

type AuthContextValue = {
  user: AuthUser | null
  signIn: (identifier: string, persistent: boolean) => void
  signOut: () => void
}

const AuthContext = React.createContext<AuthContextValue | null>(null)

/** Makes the signed-in user available anywhere in the app via useAuth(). */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const raw = React.useSyncExternalStore(
    subscribeToSession,
    getSessionSnapshot,
    getServerSessionSnapshot
  )
  const user = React.useMemo(() => readStoredUser(raw), [raw])

  const signIn = React.useCallback(
    (identifier: string, persistent: boolean) => {
      saveUser(createDemoUser(identifier), persistent)
    },
    []
  )

  const signOut = React.useCallback(() => {
    clearUser()
  }, [])

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = React.useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
