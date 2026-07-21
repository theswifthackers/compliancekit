import { cn } from "@/lib/utils"

export function ComplianceKitLogo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center font-display text-base font-normal uppercase leading-tight tracking-normal sm:text-[1.35rem]", compact && "sm:text-[1.2rem]", className)}>ComplianceKit</span>
  )
}
