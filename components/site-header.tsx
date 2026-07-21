import Link from "next/link"
import { FilePlus2 } from "lucide-react"
import { ComplianceKitLogo } from "@/components/compliance-kit-logo"
import { ThemeToggle } from "./theme-toggle"

export function SiteHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className="sticky top-0 z-40 border-b border-foreground/15 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-[1600px] items-center justify-between px-5 lg:px-8">
        <Link href="/" aria-label="ComplianceKit home" className="outline-none focus-visible:rounded-full focus-visible:ring-2 focus-visible:ring-ring">
          <ComplianceKitLogo compact={compact} />
        </Link>
        <nav className="flex items-center gap-2" aria-label="Primary navigation">
          {!compact && (
            <Link
              href="/generator"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-primary bg-primary px-3.5 text-sm font-semibold text-primary-foreground outline-none transition hover:-translate-y-0.5 hover:border-foreground hover:bg-foreground hover:text-background focus-visible:ring-2 focus-visible:ring-ring"
            >
              <FilePlus2 aria-hidden="true" className="size-[1.05rem]" />
              <span>Create policy</span>
            </Link>
          )}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
