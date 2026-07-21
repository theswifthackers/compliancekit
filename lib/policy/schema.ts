import { z } from "zod"
import type { GeneratorDraftV1, ValidationIssue } from "./types"

const url = z.string().refine((value) => !value || /^https?:\/\//i.test(value), "Use a complete http:// or https:// URL")

export const generatorDraftSchema = z.object({
  schemaVersion: z.literal(1),
  preset: z.literal("simple-no-tracking-gdpr"),
  documents: z.array(z.enum(["privacy", "terms"])).min(1),
  controller: z.object({
    ownerType: z.enum(["individual", "company"]), legalName: z.string(), developerName: z.string(),
    email: z.string(), country: z.string(), address: z.string(), dpo: z.string(), euRepresentative: z.string(),
  }),
  app: z.object({
    name: z.string(), platforms: z.array(z.string()), businessModel: z.string(), effectiveDate: z.string(),
    minimumAge: z.number().min(0).max(21), digitalConsentAge: z.number().min(13).max(18),
    website: url, appStoreUrl: url, playStoreUrl: url,
  }),
  processingActivities: z.array(z.object({
    id: z.string(), categories: z.array(z.string()), source: z.string(), purpose: z.string(),
    lawfulBasis: z.enum(["consent", "contract", "legal-obligation", "legitimate-interests"]),
    retention: z.string(), recipients: z.string(), shared: z.boolean(), internationalTransfer: z.boolean(),
  })),
  features: z.object({
    accounts: z.boolean(), supportContact: z.boolean(), location: z.boolean(), ai: z.boolean(),
    automatedDecisions: z.boolean(), cookies: z.boolean(), advertising: z.boolean(), analytics: z.boolean(),
    behavioralTracking: z.boolean(), encryptionInTransit: z.boolean(), deletionMethod: z.string(),
  }),
  services: z.array(z.object({ id: z.string(), name: z.string(), category: z.string(), policyUrl: url })),
  terms: z.object({ purchases: z.boolean(), subscriptions: z.boolean(), userContent: z.boolean(), openSource: z.boolean(), licenseName: z.string(), governingLaw: z.string(), jurisdiction: z.string() }),
  overrides: z.record(z.string(), z.object({ content: z.string(), baseHash: z.string() })),
  disclaimerAccepted: z.boolean(),
})

export function validateDraft(draft: GeneratorDraftV1): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const add = (field: string, message: string, step: number, severity: "error" | "warning" = "error") => issues.push({ field, message, step, severity })
  if (!draft.documents.length) add("documents", "Select at least one document.", 0)
  if (!draft.controller.legalName.trim()) add("controller.legalName", "Enter the legal controller name.", 1)
  if (!draft.controller.email.trim() || !z.string().email().safeParse(draft.controller.email).success) add("controller.email", "Enter a valid contact email.", 1)
  if (!draft.controller.country.trim()) add("controller.country", "Enter the controller's country.", 1)
  if (!draft.controller.address.trim()) add("controller.address", "A business address is strongly recommended for a GDPR notice.", 1, "warning")
  if (!draft.app.name.trim()) add("app.name", "Enter the app name.", 2)
  if (!draft.app.platforms.length) add("app.platforms", "Select at least one platform.", 2)
  if (!draft.app.effectiveDate) add("app.effectiveDate", "Choose an effective date.", 2)
  draft.processingActivities.forEach((activity, index) => {
    if (!activity.categories.length) add(`processingActivities.${index}.categories`, "Choose at least one data category.", 3)
    if (!activity.purpose.trim()) add(`processingActivities.${index}.purpose`, "Describe why this data is processed.", 3)
    if (!activity.retention.trim()) add(`processingActivities.${index}.retention`, "Describe the retention period or criteria.", 3)
  })
  if (draft.features.behavioralTracking && !draft.features.analytics && !draft.features.advertising) add("features.behavioralTracking", "Tracking is enabled without analytics or advertising; verify this is intentional.", 4, "warning")
  if (draft.services.length && !draft.processingActivities.length) add("services", "Selected SDKs may process data; add their processing activity or confirm they collect nothing.", 4, "warning")
  if (draft.documents.includes("terms") && !draft.terms.governingLaw.trim()) add("terms.governingLaw", "Governing law is required for Terms.", 5)
  if (draft.documents.includes("terms") && !draft.terms.jurisdiction.trim()) add("terms.jurisdiction", "Dispute jurisdiction is required for Terms.", 5)
  if (draft.terms.openSource && !draft.terms.licenseName.trim()) add("terms.licenseName", "Name the open-source license.", 5)
  if (!draft.disclaimerAccepted) add("disclaimerAccepted", "Accept the legal-template disclaimer before exporting.", 6)
  for (const [field, value] of [["app.website", draft.app.website], ["app.appStoreUrl", draft.app.appStoreUrl], ["app.playStoreUrl", draft.app.playStoreUrl]] as const) {
    if (value && !/^https?:\/\//i.test(value)) add(field, "Use a complete http:// or https:// URL.", 2)
  }
  return issues
}

export function hasBlockingIssues(draft: GeneratorDraftV1) {
  return validateDraft(draft).some((issue) => issue.severity === "error")
}
