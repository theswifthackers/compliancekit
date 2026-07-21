import { describe, expect, it } from "vitest"
import { createDemoDraft, createEmptyDraft, SERVICE_CATALOG } from "./constants"
import { buildBundle, buildPrivacyPolicy, buildTerms, staleOverrideIds } from "./generator"
import { validateDraft } from "./schema"

describe("policy generators", () => {
  it("keeps the no-tracking preset free of positive tracking, AI, location, CCPA, and DSA clauses", () => {
    const document = buildPrivacyPolicy(createDemoDraft())
    expect(document.sections.map((section) => section.id)).not.toContain("privacy-location")
    expect(document.sections.map((section) => section.id)).not.toContain("privacy-ai")
    expect(document.sections.map((section) => section.id)).not.toContain("privacy-services")
    const text = JSON.stringify(document)
    expect(text).not.toContain("CCPA")
    expect(text).not.toContain("Digital Services Act")
    expect(text).toContain("does not use advertising, behavioral tracking, analytics")
  })

  it("adds conditional sections exactly once", () => {
    const draft = createDemoDraft()
    draft.features.location = true
    draft.features.ai = true
    draft.features.automatedDecisions = true
    draft.services = [SERVICE_CATALOG[0]]
    const ids = buildPrivacyPolicy(draft).sections.map((section) => section.id)
    expect(ids.filter((id) => id === "privacy-location")).toHaveLength(1)
    expect(ids.filter((id) => id === "privacy-ai")).toHaveLength(1)
    expect(ids.filter((id) => id === "privacy-services")).toHaveLength(1)
  })

  it("keeps payment and user-content terms conditional", () => {
    const draft = createDemoDraft()
    expect(buildTerms(draft).sections.map((section) => section.id)).not.toContain("terms-payments")
    draft.terms.subscriptions = true
    draft.terms.userContent = true
    const ids = buildTerms(draft).sections.map((section) => section.id)
    expect(ids).toContain("terms-payments")
    expect(ids).toContain("terms-content")
  })

  it("marks an edited section stale after a dependency changes", () => {
    const draft = createDemoDraft()
    const first = buildPrivacyPolicy(draft).sections[0]
    draft.overrides[first.id] = { content: "Custom wording", baseHash: first.dependencyHash }
    expect(staleOverrideIds(draft, [buildPrivacyPolicy(draft)])).toEqual([])
    draft.app.name = "Changed App"
    expect(staleOverrideIds(draft, [buildPrivacyPolicy(draft)])).toContain(first.id)
  })

  it("requires core fields and disclaimer before export", () => {
    const issues = validateDraft(createEmptyDraft())
    expect(issues.some((issue) => issue.field === "controller.legalName" && issue.severity === "error")).toBe(true)
    expect(issues.some((issue) => issue.field === "disclaimerAccepted" && issue.severity === "error")).toBe(true)
  })

  it("derives both documents and store checklist from one bundle", () => {
    const draft = createDemoDraft()
    const bundle = buildBundle(draft, "2026-07-20T00:00:00.000Z")
    expect(bundle.documents.map((document) => document.type)).toEqual(["privacy", "terms"])
    expect(bundle.storeChecklist.apple.join(" ")).toContain("No data collected")
  })
})
