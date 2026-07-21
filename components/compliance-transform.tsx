"use client"

import { ShieldCheck } from "lucide-react"
import { useReducedMotion } from "motion/react"
import MagicTransform from "@/components/react-bits/magic-transform"

const results = [
  { id: "privacy", label: "Privacy", color: "#ef643f", textColor: "#fffaf2" },
  { id: "terms", label: "Terms", color: "#191714", textColor: "#fffaf2" },
  { id: "html", label: "HTML", color: "#6f7f45", textColor: "#ffffff" },
  { id: "json", label: "JSON", color: "#a54764", textColor: "#ffffff" },
  { id: "markdown", label: "Markdown", color: "#486b85", textColor: "#ffffff" },
]

export function ComplianceTransform() {
  const reduceMotion = useReducedMotion()

  return (
    <MagicTransform
      height="min(74svh, 720px)"
      documentDuration={4.6}
      documentWidth={210}
      documentHeight={300}
      documentGap={72}
      centerSize={72}
      particleCount={14}
      axisColor="#ef643f"
      results={results}
      paused={Boolean(reduceMotion)}
      centerContent={<ShieldCheck aria-hidden="true" className="size-9 text-primary" strokeWidth={1.5} />}
      className="rounded-none bg-transparent"
      classNames={{
        document: "border-foreground/15 bg-card",
        center: "rounded-full border border-foreground/15 bg-background text-foreground shadow-none",
        resultBody: "opacity-80",
      }}
    />
  )
}
