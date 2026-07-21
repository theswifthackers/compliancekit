"use client"

import Link from "next/link"
import type { ReactNode } from "react"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

type IconActionProps = {
  label: string
  children: ReactNode
  href?: string
  className?: string
  onClick?: () => void
}

export function IconAction({ label, children, href, className, onClick }: IconActionProps) {
  const actionClass = cn(
    "grid size-11 place-items-center rounded-full border border-foreground/15 bg-background/75 text-foreground outline-none backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-foreground/45 hover:bg-foreground hover:text-background focus-visible:ring-2 focus-visible:ring-ring",
    className,
  )
  const action = href ? (
    <Link href={href} aria-label={label} className={actionClass}>{children}</Link>
  ) : (
    <button type="button" aria-label={label} className={actionClass} onClick={onClick}>{children}</button>
  )

  return (
    <Tooltip>
      <TooltipTrigger render={action} />
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  )
}
