import Link from "next/link"
import {
  ArrowRight,
  Braces,
  ChevronRight,
  CircleHelp,
  CodeXml,
  Download,
  FileText,
  HardDrive,
  LockKeyhole,
  ScanSearch,
  ShieldCheck,
} from "lucide-react"
import { GsapWorkflow } from "@/components/gsap-workflow"
import { LandingMotion } from "@/components/landing-motion"
import { SiteHeader } from "@/components/site-header"
import { VerticalLineField } from "@/components/vertical-line-field"
import { Button } from "@/components/ui/button"

const faqs = [
  ["What does ComplianceKit generate?", "A configurable Privacy Policy and Terms & Conditions assembled from one structured profile of your app."],
  ["Does ComplianceKit upload my answers?", "No. Drafts stay in local browser storage, and document generation and exports run entirely in your browser."],
  ["Can I use the documents as-is?", "Treat them as a carefully structured starting point. Verify every statement against your app and seek qualified legal advice where appropriate."],
  ["Which formats can I export?", "Standalone HTML, XML, JSON, Markdown, plain text, and a print-ready PDF workflow."],
]

const capabilities = [
  [ShieldCheck, "Privacy policy"],
  [FileText, "Terms & conditions"],
  [HardDrive, "Local processing"],
  [CodeXml, "Six export formats"],
]

export default function Home() {
  return (
    <div className="landing-shell min-h-screen overflow-clip">
      <VerticalLineField />
      <SiteHeader />
      <LandingMotion>
        <main className="relative z-10">
          <section className="hero-section relative min-h-[calc(100svh-4.5rem)] border-b border-foreground/15" aria-labelledby="landing-title">
            <div className="mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-[1600px] items-center px-5 py-10 lg:px-12 lg:py-14 xl:px-20">
              <h1 id="landing-title" className="max-w-[14ch] font-display text-[clamp(3.4rem,8.5vw,8.75rem)] font-normal uppercase leading-[1.03] tracking-normal">
                <span className="hero-title-line block overflow-hidden"><span className="block">Your app.</span></span>
                <span className="hero-title-line block overflow-hidden text-primary"><span className="block">Your policies.</span></span>
                <span className="hero-title-line block overflow-hidden"><span className="block">Your kit.</span></span>
              </h1>
            </div>
          </section>

          <section className="capability-strip border-b border-white/10 bg-black py-5 text-white" aria-label="Capabilities">
            <div className="capability-track font-display text-xl font-normal uppercase leading-none tracking-normal sm:text-2xl">
              {[0, 1].map((groupIndex) => (
                <div key={groupIndex} className="capability-group" aria-hidden={groupIndex === 1}>
                  {capabilities.map(([Icon, label]) => (
                    <div key={String(label)} className="flex items-center gap-5">
                      <span className="flex items-center gap-3 whitespace-nowrap"><Icon className="size-5 text-primary" />{String(label)}</span>
                      <span className="size-1 rounded-full bg-primary" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>

          <GsapWorkflow />

          <section className="mx-auto max-w-[1600px] px-5 py-24 lg:px-12 lg:py-36 xl:px-20">
            <div className="grid items-end gap-8 border-b border-foreground/20 pb-9">
              <div>
                <h2 className="mt-4 max-w-4xl font-display text-4xl font-normal uppercase leading-[1.12] tracking-normal sm:text-5xl lg:text-7xl">Less legal theatre. More clarity.</h2></div>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <article className="reveal-item feature-panel md:col-span-2 lg:row-span-2"><LockKeyhole /><span className="feature-count">01</span><div><h3>Private by architecture</h3><p>Your structured answers are stored and processed locally. There is no account, analytics script, or document server.</p></div></article>
              <article className="reveal-item feature-panel"><Braces /><span className="feature-count">02</span><div><h3>Conditional language</h3><p>Clauses appear because your answers require them—not because a template included everything.</p></div></article>
              <article className="reveal-item feature-panel feature-panel-accent"><Download /><span className="feature-count">03</span><div><h3>Portable by default</h3><p>Export clean files that do not depend on ComplianceKit to keep working.</p></div></article>
              <article className="reveal-item feature-panel lg:col-span-2"><ScanSearch /><span className="feature-count">04</span><div><h3>Made to be reviewed</h3><p>Edit individual sections, spot stale overrides, and check app-store consistency before publishing.</p></div></article>
            </div>
          </section>

          <section id="faq" className="faq-section border-y border-white/10">
            <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-24 lg:grid-cols-[.75fr_1.25fr] lg:px-12 xl:px-20">
              <div className="reveal-item"><CircleHelp className="size-8 text-primary" /><h2 className="mt-6 font-display text-4xl font-normal uppercase leading-[1.12] tracking-normal sm:text-6xl">Straight answers.</h2><p className="mt-5 max-w-sm leading-7 text-white/60">The tool is transparent about what it does, where your information stays, and what still requires human judgment.</p></div>
              <div className="divide-y divide-background/20 border-y border-background/20">
                {faqs.map(([question, answer], index) => <details key={question} className="reveal-item group py-6"><summary className="flex cursor-pointer list-none items-center gap-5 text-lg font-medium"><span className="font-display text-sm text-primary">0{index + 1}</span><span className="flex-1">{question}</span><ChevronRight className="size-5 transition-transform group-open:rotate-90" /></summary><p className="ml-11 mt-4 max-w-2xl leading-7 text-white/60">{answer}</p></details>)}
              </div>
            </div>
          </section>

          <section className="closing-cta overflow-hidden bg-white px-5 py-24 text-zinc-950 lg:px-12 lg:py-32">
            <div className="mx-auto max-w-[1600px] text-center">
              <p className="text-xs font-semibold uppercase tracking-[.22em]">Your app already has a story</p>
              <h2 className="cta-wordmark mt-8 font-display text-[clamp(3.25rem,8vw,8rem)] font-normal uppercase leading-[1.08] tracking-normal">Make it clear.</h2>
              <p className="mx-auto mt-10 max-w-xl text-lg leading-7 text-zinc-600">Turn real product decisions into policies people can understand and you can actually maintain.</p>
              <Button render={<Link href="/generator" />} nativeButton={false} size="lg" className="mt-9 h-12 rounded-full bg-zinc-950 px-7 text-white hover:bg-zinc-800">Try it now! <ArrowRight className="ml-1 size-4" /></Button>
            </div>
          </section>
        </main>

        <footer className="relative z-10 border-t border-foreground/15 bg-background">
          <div className="mx-auto max-w-[1600px] px-5 py-8 text-center text-sm text-muted-foreground lg:px-12 xl:px-20">Made by the Swift Hackers SIG</div>
        </footer>
      </LandingMotion>
    </div>
  )
}
