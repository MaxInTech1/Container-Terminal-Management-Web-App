"use client";

import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  return (
    <header className="relative flex h-16 shrink-0 items-center justify-end border-b border-white/10 bg-[#0d122b] px-6 text-white">
      <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 text-base font-semibold text-white">
        Terminal Operating System
      </span>

      {/* Right: Account / Back to Login */}
      <button
        type="button"
        aria-label="Account"
        onClick={() => router.push("/login")}
        className="flex items-center rounded-full p-1 transition hover:bg-white/10"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white ring-1 ring-white/20">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-current"
            aria-hidden="true"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-3.3 3.6-5.5 8-5.5s8 2.2 8 5.5" />
          </svg>
        </span>
      </button>
    </header>
  );
}
