import Image from "next/image"

import { cn } from "@/lib/utils"

/**
 * DP World Djen Djen logo, with no background box so it sits directly on the
 * sidebar or page. Two transparent files are used: dark lettering in light
 * mode, white lettering in dark mode (the green and pink accents stay the same).
 * CSS picks the right file, so there is no flash when switching themes.
 */
export function BrandLogo({ className }: { className?: string }) {
  return (
    <div className={cn("relative shrink-0", className)}>
      <Image
        src="/dp-world-logo.png"
        alt="DP World Djen Djen"
        width={700}
        height={442}
        className="absolute inset-0 size-full object-contain dark:hidden"
        priority
      />
      <Image
        src="/dp-world-logo-dark.png"
        alt="DP World Djen Djen"
        width={700}
        height={442}
        className="absolute inset-0 hidden size-full object-contain dark:block"
        priority
      />
    </div>
  )
}

/** Logo shown above the login card. */
export function Brand({ className }: { className?: string }) {
  return <BrandLogo className={cn("h-24 w-40", className)} />
}
