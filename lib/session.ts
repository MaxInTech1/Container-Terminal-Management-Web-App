import { allOperations, Operation } from "@/lib/operations"
import { SESSION_COOKIE } from "@/lib/session-cookie"

/**
 * Demo sign-in session stored in the browser.
 * To use real authentication, replace saveUser / clearUser / readStoredUser
 * with calls to your backend and keep the AuthUser shape in sync.
 */

export type AuthUser = {
  name: string
  email: string
  role: string
  permissions: Operation[]
}

const STORAGE_KEY = "dpworld-djendjen.user"
const listeners = new Set<() => void>()

function readRaw(): string | null {
  return (
    window.localStorage.getItem(STORAGE_KEY) ??
    window.sessionStorage.getItem(STORAGE_KEY)
  )
}

function notifyListeners() {
  for (const listener of listeners) {
    listener()
  }
}

/** Used by AuthProvider's useSyncExternalStore. */
export function subscribeToSession(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("storage", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

export function getSessionSnapshot(): string | null {
  return readRaw()
}

export function getServerSessionSnapshot(): null {
  return null
}

/** Builds a demo user from whatever was typed into the login form. */
export function createDemoUser(identifier: string): AuthUser {
  const trimmed = identifier.trim()
  const isEmail = trimmed.includes("@")
  const local = isEmail ? trimmed.split("@")[0] : trimmed
  const name = local
    .replace(/[._-]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())
  const email = isEmail
    ? trimmed
    : `${local.toLowerCase().replace(/\s+/g, ".")}@djen-djen.local`

  return {
    name,
    email,
    role: "Yard operator",
    permissions: [...allOperations],
  }
}

/** Reads and validates the stored user; fills in defaults for older sessions. */
export function readStoredUser(raw: string | null): AuthUser | null {
  if (!raw) return null
  try {
    const stored = JSON.parse(raw) as Partial<AuthUser>
    if (typeof stored.name !== "string" || !stored.name) return null
    return {
      name: stored.name,
      email: stored.email ?? "",
      role: stored.role ?? "Yard operator",
      permissions: Array.isArray(stored.permissions)
        ? stored.permissions
        : [...allOperations],
    }
  } catch {
    return null
  }
}

function setSessionCookie() {
  document.cookie = `${SESSION_COOKIE}=1; path=/; SameSite=Lax`
}

/** Called by the client auth guard if the stored user is missing. */
export function clearSessionCookie() {
  document.cookie = `${SESSION_COOKIE}=; path=/; max-age=0; SameSite=Lax`
}

/** Saves the user in localStorage ("keep me signed in") or sessionStorage. */
export function saveUser(user: AuthUser, persistent: boolean) {
  const target = persistent ? window.localStorage : window.sessionStorage
  const other = persistent ? window.sessionStorage : window.localStorage
  target.setItem(STORAGE_KEY, JSON.stringify(user))
  other.removeItem(STORAGE_KEY)
  setSessionCookie()
  notifyListeners()
}

export function clearUser() {
  window.localStorage.removeItem(STORAGE_KEY)
  window.sessionStorage.removeItem(STORAGE_KEY)
  clearSessionCookie()
  notifyListeners()
}
