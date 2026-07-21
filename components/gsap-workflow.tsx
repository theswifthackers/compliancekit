import Link from "next/link"
import { Check, Download, FileCheck2, Layers3, ListChecks } from "lucide-react"
import { Button } from "@/components/ui/button"

export function GsapWorkflow() {
  return (
    <section id="workflow" className="workflow-section relative border-b border-foreground/15 bg-background lg:min-h-[320vh]">
      <div className="workflow-stage grid w-full items-center gap-10 px-5 py-20 lg:sticky lg:top-[4.5rem] lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] lg:py-10 lg:pr-8 lg:pl-12 xl:pr-12 xl:pl-20">
        <div className="min-w-0">
          <h2 className="mt-5 max-w-2xl font-display text-[clamp(1.9rem,2.55vw,3.25rem)] font-normal uppercase leading-[1.08] tracking-normal"><span className="block whitespace-nowrap">From answers to</span><span className="block whitespace-nowrap">accountable words.</span></h2>
          <div className="mt-10 space-y-6 border-l border-foreground/20 pl-6">
            <div className="workflow-copy"><span className="workflow-number">01</span><h3>Declare</h3><p>Map the app, controller, data, SDKs, and commercial features.</p></div>
            <div className="workflow-copy"><span className="workflow-number">02</span><h3>Assemble</h3><p>Only relevant clauses enter the document set.</p></div>
            <div className="workflow-copy"><span className="workflow-number">03</span><h3>Export</h3><p>Take clean, portable files anywhere you host.</p></div>
          </div>
        </div>

        <div className="workflow-card-stack stack-stage relative min-h-[31rem] w-full min-w-0 max-w-[58rem] justify-self-end">
          <article className="workflow-card stack-card workflow-card-input" data-depth="0">
            <div className="workflow-card-bar"><span>App profile</span><ListChecks className="size-5" /></div>
            <div className="card-body app-start-layout">
              <div>
                <p className="eyebrow">01 — App profile</p>
                <h3 className="product-heading -ml-1 mt-4">Start with your app</h3>
                <p className="mt-5 max-w-sm text-base leading-7 text-muted-foreground">Answer a few questions about your data, accounts, payments, and SDKs.</p>
              </div>
              <div className="mt-auto border-t border-foreground/12 pt-5">
                <div className="flex items-center justify-between text-[.65rem] font-semibold uppercase tracking-[.14em]"><span>App profile</span><span>01 / 03</span></div>
                <div className="mt-3 h-px bg-foreground/12"><span className="block h-px w-1/3 bg-primary" /></div>
              </div>
            </div>
          </article>

          <article className="workflow-card stack-card workflow-card-document" data-depth="future">
            <div className="workflow-card-bar"><span>Conditional assembly</span><Layers3 className="size-5" /></div>
            <div className="card-body">
              <p className="eyebrow">Privacy Policy · Section 04</p>
              <h3 className="product-heading clauses-title -ml-1 mt-2"><span>Clauses added to</span><span>your documents</span></h3>
              <div className="mt-6 divide-y divide-foreground/12 border-y border-foreground/12">
                <div className="clause"><Check /><span className="row-label">Account identifiers</span><span className="status-included">Included</span></div>
                <div className="clause row-excluded"><span className="clause-x">×</span><span className="row-label">Advertising identifiers</span><span>Excluded</span></div>
                <div className="clause"><Check /><span className="row-label">Payment records</span><span className="status-included">Included</span></div>
              </div>
              <p className="mt-6 max-w-2xl border-l-2 border-primary pl-4 text-sm leading-6 text-muted-foreground">We included account identifiers and payment records because you marked account creation and subscriptions as active.</p>
            </div>
          </article>

          <article className="workflow-card stack-card workflow-card-export" data-depth="future">
            <div className="workflow-card-bar"><span>Ready to own</span><FileCheck2 className="size-5" /></div>
            <div className="card-body export-layout relative min-h-[26rem] overflow-hidden">
              <div className="relative z-10 max-w-[31rem]">
                <h3 className="product-heading export-title -ml-1"><span>Your kit is</span><span>ready.</span></h3>
                <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground">Your Privacy Policy and Terms of Service are ready to download. Files were generated locally in your browser.</p>
                <Button render={<Link href="/generator" />} nativeButton={false} className="download-button mt-7"><Download className="mr-1 size-4" />Download policy kit</Button>
                <div className="formats">
                  <p className="mb-2 text-[.62rem] font-semibold uppercase tracking-[.16em] text-muted-foreground">Available formats</p>
                  <nav className="flex flex-wrap items-center gap-x-2 gap-y-2" aria-label="Available export formats">
                    {["HTML", "XML", "JSON", "MD", "TXT", "PDF"].map((format, index) => <span key={format} className="contents"><span>{format}</span>{index < 5 && <span className="text-border" aria-hidden="true">/</span>}</span>)}
                  </nav>
                </div>
              </div>
              <FileCheck2 aria-hidden="true" className="download-mark text-primary" strokeWidth={.8} />
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
