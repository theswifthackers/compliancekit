import Link from "next/link"
import { Check, Download, FileCheck2, Layers3, ListChecks } from "lucide-react"
import { Button } from "@/components/ui/button"

export function GsapWorkflow() {
  return (
    <section id="workflow" className="workflow-section relative border-b border-foreground/15 bg-background lg:min-h-[240vh]">
      <div className="workflow-stage mx-auto grid max-w-[1600px] items-center gap-10 px-5 py-20 lg:sticky lg:top-[4.5rem] lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[.68fr_1.32fr] lg:px-12 lg:py-10 xl:px-20">
        <div>
          <h2 className="mt-5 max-w-xl text-4xl font-semibold uppercase leading-[.98] tracking-[-.035em] sm:text-5xl xl:text-6xl">From answers<br />to accountable<br />words.</h2>
          <div className="mt-10 space-y-6 border-l border-foreground/20 pl-6">
            <div className="workflow-copy"><span className="workflow-number">01</span><h3>Declare</h3><p>Map the app, controller, data, SDKs, and commercial features.</p></div>
            <div className="workflow-copy"><span className="workflow-number">02</span><h3>Assemble</h3><p>Only relevant clauses enter the document set.</p></div>
            <div className="workflow-copy"><span className="workflow-number">03</span><h3>Export</h3><p>Take clean, portable files anywhere you host.</p></div>
          </div>
        </div>

        <div className="workflow-card-stack stack-stage relative min-h-[31rem]">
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
              <h3 className="product-heading clauses-title -ml-1 mt-2">Clauses<br />added to<br />your documents</h3>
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
                <h3 className="product-heading -ml-1">Your kit is ready.</h3>
                <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground">Your Privacy Policy and Terms of Service are ready to download. Files were generated locally in your browser.</p>
                <Button render={<Link href="/generator" />} nativeButton={false} className="download-button mt-7 rounded-[2px]"><Download className="mr-1 size-4" />Download policy kit</Button>
                <div className="formats">
                  <p className="mb-2 text-[.62rem] font-semibold uppercase tracking-[.16em] text-muted-foreground">Available formats</p>
                  <nav className="flex flex-wrap items-center gap-x-2 gap-y-2" aria-label="Available export formats">
                    {["HTML", "XML", "JSON", "MD", "TXT", "PDF"].map((format, index) => <span key={format} className="contents"><span>{format}</span>{index < 5 && <span className="text-border" aria-hidden="true">/</span>}</span>)}
                  </nav>
                </div>
              </div>
              <Download aria-hidden="true" className="download-mark text-primary" strokeWidth={.85} />
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
