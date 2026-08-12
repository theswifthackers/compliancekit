import Link from "next/link"
import { Check, Download, FileCheck2, FileText, Layers3, ListChecks, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const profileRows = [
  ["App name", "Harbor Notes"],
  ["Platforms", "iOS · Web"],
  ["Accounts", "Email sign-in"],
  ["Payments", "Subscriptions"],
  ["Advertising IDs", "Not used"],
] as const

const clauseRows = [
  {
    section: "4.1",
    label: "Account identifiers",
    kept: true,
    note: "Kept — you collect emails at signup",
  },
  {
    section: "4.2",
    label: "Advertising identifiers",
    kept: false,
    note: "Left out — no ad SDKs selected",
  },
  {
    section: "5.1",
    label: "Payment records",
    kept: true,
    note: "Kept — subscriptions are on",
  },
] as const

const exportFiles = [
  ["privacy-policy.html", "Standalone page"],
  ["terms-and-conditions.md", "Editable draft"],
  ["policy-kit.json", "Structured source"],
] as const

export function GsapWorkflow() {
  return (
    <section id="workflow" className="workflow-section relative border-b border-foreground/15 bg-background lg:min-h-[320vh]">
      <div className="workflow-stage grid w-full items-center gap-10 px-5 py-20 lg:sticky lg:top-[4.5rem] lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] lg:py-10 lg:pr-8 lg:pl-12 xl:pr-12 xl:pl-20">
        <div className="min-w-0">
          <h2 className="mt-5 max-w-xl font-display text-[clamp(1.9rem,2.55vw,3.25rem)] font-normal uppercase leading-[1.08] tracking-normal">
            <span className="block whitespace-nowrap">Three quiet steps.</span>
            <span className="block whitespace-nowrap">One clear kit.</span>
          </h2>
          <div className="mt-10 space-y-6 border-l border-foreground/20 pl-6">
            <div className="workflow-copy">
              <span className="workflow-number">01</span>
              <h3>Profile</h3>
              <p>Name the app, platforms, data, and the features you actually ship.</p>
            </div>
            <div className="workflow-copy">
              <span className="workflow-number">02</span>
              <h3>Draft</h3>
              <p>Only matching clauses land in Privacy and Terms.</p>
            </div>
            <div className="workflow-copy">
              <span className="workflow-number">03</span>
              <h3>Export</h3>
              <p>Download files you can host, edit, and keep offline.</p>
            </div>
          </div>
        </div>

        <div className="workflow-card-stack stack-stage relative min-h-[31rem] w-full min-w-0 max-w-[58rem] justify-self-end">
          <article className="workflow-card stack-card workflow-card-input" data-depth="0">
            <div className="workflow-card-bar">
              <span>App profile</span>
              <ListChecks className="size-4 opacity-70" />
            </div>
            <div className="card-body app-start-layout">
              <div>
                <p className="panel-kicker">Step 1 of 3</p>
                <h3 className="panel-title mt-3">What does this app do?</h3>
                <p className="panel-lede mt-3">
                  Fill in the product facts once. Those answers decide which disclosures show up later.
                </p>
              </div>
              <dl className="profile-sheet mt-8">
                {profileRows.map(([label, value]) => (
                  <div key={label} className="profile-row">
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-auto border-t border-foreground/12 pt-4">
                <div className="flex items-center justify-between text-[.7rem] text-muted-foreground">
                  <span>Saved locally</span>
                  <span>1 / 3</span>
                </div>
                <div className="mt-3 h-1 overflow-hidden rounded-sm bg-foreground/10">
                  <span className="block h-full w-1/3 bg-primary" />
                </div>
              </div>
            </div>
          </article>

          <article className="workflow-card stack-card workflow-card-document" data-depth="future">
            <div className="workflow-card-bar">
              <span>Privacy Policy</span>
              <Layers3 className="size-4 opacity-70" />
            </div>
            <div className="card-body">
              <p className="panel-kicker">Draft outline · Section 4</p>
              <h3 className="panel-title mt-3">What made it into the draft</h3>
              <p className="panel-lede mt-3">
                Harbor Notes collects accounts and runs subscriptions, so those sections stay. Ads do not.
              </p>
              <ul className="clause-sheet mt-7">
                {clauseRows.map((row) => (
                  <li key={row.section} className={row.kept ? "clause-line" : "clause-line is-skipped"}>
                    <span className="clause-mark" aria-hidden="true">
                      {row.kept ? <Check className="size-3.5" strokeWidth={2.5} /> : <X className="size-3.5" strokeWidth={2.5} />}
                    </span>
                    <div className="min-w-0">
                      <p className="clause-heading">
                        <span className="clause-index">{row.section}</span>
                        {row.label}
                      </p>
                      <p className="clause-note">{row.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="workflow-card stack-card workflow-card-export" data-depth="future">
            <div className="workflow-card-bar">
              <span>Export</span>
              <FileCheck2 className="size-4 opacity-70" />
            </div>
            <div className="card-body export-layout relative min-h-[26rem]">
              <div className="relative z-10 max-w-[34rem]">
                <p className="panel-kicker">Step 3 of 3</p>
                <h3 className="panel-title mt-3">Files ready on this device</h3>
                <p className="panel-lede mt-3">
                  Nothing was uploaded. Download what you need, then host or edit it wherever the app lives.
                </p>
                <ul className="export-sheet mt-7">
                  {exportFiles.map(([name, hint]) => (
                    <li key={name} className="export-row">
                      <FileText className="size-4 shrink-0 text-primary" strokeWidth={1.75} />
                      <div className="min-w-0 flex-1">
                        <p className="export-name">{name}</p>
                        <p className="export-hint">{hint}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <Button render={<Link href="/generator" />} nativeButton={false} className="download-button mt-8">
                  <Download className="mr-1 size-4" />
                  Download policy kit
                </Button>
                <p className="formats mt-5 text-muted-foreground">Also available as XML, TXT, and PDF.</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
