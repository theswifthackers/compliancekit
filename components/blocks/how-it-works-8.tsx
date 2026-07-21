"use client"

import { Check, FileCheck2, MoveRight, ShieldCheck } from "lucide-react"
import { motion, useReducedMotion, type Variants } from "motion/react"

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]

const answers = [
  ["AP", "App profile", "Captured"],
  ["DP", "Data practices", "Mapped"],
  ["FS", "Features & SDKs", "Checked"],
]

const clauses = [
  ["analytics", "exclude clause"],
  ["account data", "include clause"],
  ["subscriptions", "include terms"],
]

function AnswerVisual() {
  return <div className="flex h-full flex-col justify-center gap-2.5">{answers.map(([code, name, state]) => <div key={code} className="flex items-center gap-3 rounded-xl border border-foreground/15 bg-background/65 px-3.5 py-2.5"><span className="grid size-8 place-items-center rounded-lg bg-foreground font-display text-sm font-semibold text-background">{code}</span><span className="min-w-0 flex-1 truncate text-sm font-medium">{name}</span><span className="inline-flex items-center gap-1 rounded-full border border-foreground/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground"><Check className="size-3 text-primary" />{state}</span></div>)}</div>
}

function ClauseVisual() {
  return <div className="flex h-full flex-col justify-center gap-2.5">{clauses.map(([from, to]) => <div key={from} className="grid grid-cols-[1fr_auto_1fr] items-center gap-2"><span className="truncate rounded-lg border border-foreground/15 bg-background/65 px-2.5 py-2 font-mono text-xs">{from}</span><MoveRight className="size-3.5 text-primary" /><span className="truncate rounded-lg border border-foreground/15 bg-background/65 px-2.5 py-2 font-mono text-xs">{to}</span></div>)}</div>
}

function ExportVisual() {
  const reduceMotion = useReducedMotion()
  return <div className="flex h-full flex-col justify-center gap-4"><div className="flex items-center justify-between"><span className="flex items-center gap-2 text-sm font-medium"><FileCheck2 className="size-4 text-primary" />Document kit</span><span className="rounded-full bg-primary/12 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">Ready</span></div><div className="h-1.5 overflow-hidden rounded-full bg-foreground/10"><motion.div initial={reduceMotion ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: .8, delay: .5, ease }} className="h-full origin-left rounded-full bg-primary" /></div><dl className="space-y-2 text-xs">{[["Documents", "2"], ["Export formats", "6"], ["Data uploads", "0"]].map(([label, value]) => <div key={label} className="flex justify-between"><dt className="text-muted-foreground">{label}</dt><dd className="font-mono">{value}</dd></div>)}</dl></div>
}

const steps = [
  { title: "Describe the app", copy: "Capture the controller, platforms, data practices, SDKs, and commercial features in one structured profile.", visual: AnswerVisual },
  { title: "Match the clauses", copy: "ComplianceKit includes only language supported by your answers and keeps both documents consistent.", visual: ClauseVisual },
  { title: "Export your kit", copy: "Review, edit, and download independent files that are ready to host wherever your app lives.", visual: ExportVisual },
]

export function HowItWorks8() {
  const reduceMotion = useReducedMotion()
  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: .1 } } }
  const item: Variants = { hidden: { opacity: 0, y: reduceMotion ? 0 : 24 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease } } }

  return (
    <section id="workflow" aria-labelledby="workflow-heading" className="border-b border-foreground/15 bg-background px-5 py-24 lg:px-12 lg:py-32 xl:px-20">
      <div className="mx-auto max-w-[1600px]">
        <motion.div initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: .6, ease }} className="grid gap-8 border-b border-foreground/20 pb-10 lg:grid-cols-[auto_1fr] lg:items-end">
          <ShieldCheck aria-hidden="true" className="size-12 text-primary" strokeWidth={1.3} />
          <h2 id="workflow-heading" className="max-w-5xl font-display text-6xl font-semibold uppercase leading-[.8] tracking-[-.055em] sm:text-7xl lg:text-9xl">Answers in. Documents out.</h2>
        </motion.div>
        <motion.ol variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="mt-14 grid list-none gap-12 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {steps.map((step, index) => { const Visual = step.visual; return <motion.li key={step.title} variants={item} className="relative"><div aria-hidden="true" className="h-56 rounded-3xl border border-foreground/15 bg-card/70 p-4 backdrop-blur-xl"><Visual /></div><div className="relative mt-7 flex items-center"><div className="absolute left-0 right-0 hidden h-px bg-foreground/15 lg:block" /><span className="relative z-10 grid size-10 place-items-center rounded-full bg-foreground font-display text-lg font-semibold text-background">0{index + 1}</span></div><h3 className="mt-6 font-display text-4xl font-semibold uppercase leading-none">{step.title}</h3><p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">{step.copy}</p></motion.li> })}
        </motion.ol>
      </div>
    </section>
  )
}
