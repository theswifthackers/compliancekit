import { TEMPLATE_VERSION } from "./constants"
import type { DocumentSection, GeneratorDraftV1, PolicyBundleV1, PolicyDocument, StoreChecklist } from "./types"

export function stableHash(value: unknown): string {
  const input = JSON.stringify(value)
  let hash = 2166136261
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0).toString(36)
}

function section(id: string, title: string, paragraphs: string[], dependency: unknown, bullets?: string[]): DocumentSection {
  return { id, title, paragraphs, bullets, dependencyHash: stableHash(dependency) }
}

function formatDate(value: string) {
  if (!value) return "Not yet specified"
  const date = new Date(`${value}T00:00:00`)
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(date)
}

function appName(draft: GeneratorDraftV1) { return draft.app.name.trim() || "Your App" }
function controllerName(draft: GeneratorDraftV1) { return draft.controller.legalName.trim() || "the app provider" }
function platformPhrase(draft: GeneratorDraftV1) { return draft.app.platforms.length ? draft.app.platforms.join(", ") : "the selected platforms" }

const BASIS_LABELS = {
  consent: "your consent",
  contract: "performance of a contract with you",
  "legal-obligation": "compliance with a legal obligation",
  "legitimate-interests": "our legitimate interests",
}

export function buildPrivacyPolicy(draft: GeneratorDraftV1): PolicyDocument {
  const app = appName(draft)
  const controller = controllerName(draft)
  const sections: DocumentSection[] = []

  sections.push(section("privacy-scope", "About this policy", [
    `This Privacy Policy explains how ${controller} handles personal data in connection with ${app} on ${platformPhrase(draft)}. It applies from ${formatDate(draft.app.effectiveDate)}.`,
    "This notice covers the app and related support services described below. It does not cover websites or services operated independently by other organisations.",
  ], [app, controller, draft.app.platforms, draft.app.effectiveDate]))

  const contact = [`Controller: ${controller}.`]
  if (draft.controller.developerName.trim() && draft.controller.developerName.trim() !== controller) contact.push(`Developer: ${draft.controller.developerName.trim()}.`)
  if (draft.controller.address.trim()) contact.push(`Address: ${draft.controller.address.trim()}, ${draft.controller.country.trim()}.`)
  else if (draft.controller.country.trim()) contact.push(`Country of establishment: ${draft.controller.country.trim()}.`)
  if (draft.controller.email.trim()) contact.push(`Privacy contact: ${draft.controller.email.trim()}.`)
  if (draft.controller.dpo.trim()) contact.push(`Data Protection Officer: ${draft.controller.dpo.trim()}.`)
  if (draft.controller.euRepresentative.trim()) contact.push(`EU representative: ${draft.controller.euRepresentative.trim()}.`)
  sections.push(section("privacy-controller", "Who is responsible for your data?", contact, draft.controller))

  if (!draft.processingActivities.length) {
    sections.push(section("privacy-data", "Data we process", [
      `${app} is configured as a no-tracking app. Based on the information supplied for this policy, the app does not collect or share personal data through the app itself.`,
      draft.features.supportContact
        ? `If you contact us at ${draft.controller.email || "the contact address above"}, we receive the information you choose to include so we can answer your request.`
        : "We do not ask you to create an account or provide personal data to use the app.",
    ], [draft.processingActivities, draft.features.supportContact, draft.features.accounts]))
  } else {
    sections.push(section("privacy-data", "Data we process and why", [
      "We process only the data described below for the stated purposes. The lawful basis and retention information apply to each activity separately.",
    ], draft.processingActivities, draft.processingActivities.map((activity) => {
      const sharing = activity.shared ? ` Recipients: ${activity.recipients || "the recipients identified in this policy"}.` : " It is not shared with independent third parties."
      return `${activity.categories.join(", ")}: obtained ${activity.source || "when you use the app"}; used to ${activity.purpose}; based on ${BASIS_LABELS[activity.lawfulBasis]}; retained ${activity.retention}.${sharing}`
    })))
  }

  const trackingStatements = []
  if (draft.features.analytics) trackingStatements.push("The app uses analytics to understand use and improve its operation.")
  if (draft.features.advertising) trackingStatements.push("The app displays advertising; the declared providers and related processing are listed below.")
  if (draft.features.behavioralTracking) trackingStatements.push("The app uses data to track activity across apps or services for advertising or measurement, where permitted and with any consent required by law.")
  if (draft.features.cookies) trackingStatements.push("The web version may use cookies or similar local technologies. Non-essential technologies require consent where applicable.")
  if (!trackingStatements.length) trackingStatements.push("The app does not use advertising, behavioral tracking, analytics, cookies, or similar technologies based on the answers used to create this policy.")
  sections.push(section("privacy-tracking", "Tracking and similar technologies", trackingStatements, draft.features))

  if (draft.features.location) sections.push(section("privacy-location", "Location data", [
    "The app processes location data only for the purposes declared in the data-processing section. Device permission can be withdrawn in system settings, although location-dependent features may then stop working.",
  ], [draft.features.location, draft.processingActivities]))

  if (draft.features.ai) {
    const aiText = ["The app uses artificial-intelligence features. Data sent to an AI feature is processed only for the declared purpose and under the lawful basis shown above."]
    if (draft.features.automatedDecisions) aiText.push("If an automated decision produces legal or similarly significant effects, you may request information about the decision and seek human review where GDPR rights apply.")
    sections.push(section("privacy-ai", "Artificial intelligence and automated decisions", aiText, [draft.features.ai, draft.features.automatedDecisions, draft.processingActivities]))
  }

  if (draft.services.length) sections.push(section("privacy-services", "Service providers", [
    "The following providers support app functionality. Their own notices explain how they handle data in their role. Selecting a provider does not replace the processing details stated above.",
  ], draft.services, draft.services.map((service) => `${service.name} — ${service.category}: ${service.policyUrl}`)))

  if (draft.processingActivities.some((activity) => activity.internationalTransfer)) sections.push(section("privacy-transfers", "International transfers", [
    "Some declared processing may involve a transfer outside the European Economic Area. We use a transfer mechanism available under applicable data-protection law and provide information about the relevant safeguard on request.",
  ], draft.processingActivities.filter((activity) => activity.internationalTransfer)))

  sections.push(section("privacy-retention", "Retention and deletion", [
    draft.processingActivities.length
      ? "Retention periods or criteria are listed with each processing activity. We delete or anonymise personal data when it is no longer needed, subject to legal obligations that require longer retention."
      : "Because the app does not collect personal data through the app, there is no app-collected personal data to retain or delete.",
    draft.features.deletionMethod.trim()
      ? `To request deletion or exercise a privacy choice: ${draft.features.deletionMethod.trim()}`
      : `Questions or privacy requests can be sent to ${draft.controller.email || "the controller contact above"}.`,
  ], [draft.processingActivities, draft.features.deletionMethod, draft.controller.email]))

  sections.push(section("privacy-security", "Security", [
    draft.features.encryptionInTransit
      ? "We use proportionate technical and organisational safeguards, including encryption in transit for declared network communications. No method of transmission or storage can guarantee absolute security."
      : "We use proportionate technical and organisational safeguards for the information we process. No method of transmission or storage can guarantee absolute security.",
  ], draft.features.encryptionInTransit))

  sections.push(section("privacy-children", "Children", [
    `The app is intended for people aged ${draft.app.minimumAge} or older. Where processing relies on consent and local law requires parental authorisation, users below the applicable digital-consent age (configured here as ${draft.app.digitalConsentAge}) must obtain it. If you believe a child provided data improperly, contact us so we can review and take appropriate action.`,
  ], [draft.app.minimumAge, draft.app.digitalConsentAge]))

  sections.push(section("privacy-rights", "Your GDPR rights", [
    "Where the GDPR applies, you may have rights of access, correction, erasure, restriction, portability, and objection. You can withdraw consent without affecting earlier lawful processing and may complain to the data-protection authority where you live, work, or believe an infringement occurred.",
    `Send requests to ${draft.controller.email || "the privacy contact above"}. We may need information to verify your identity and will respond within the time required by applicable law.`,
  ], draft.controller.email, ["Access and receive a copy of your personal data", "Correct inaccurate or incomplete personal data", "Request deletion or restriction where the legal conditions apply", "Object to certain processing and withdraw consent", "Receive portable data where applicable", "Complain to a competent data-protection authority"]))

  sections.push(section("privacy-changes", "Changes to this policy", [
    "We may update this policy when the app or applicable requirements change. We will post the revised policy with a new effective date and provide additional notice where required.",
  ], draft.app.effectiveDate))
  sections.push(section("privacy-contact", "Contact", [`Questions about this policy or our privacy practices can be sent to ${draft.controller.email || "the controller contact listed above"}.`], draft.controller.email))

  return { type: "privacy", title: `${app} Privacy Policy`, effectiveDate: draft.app.effectiveDate, sections }
}

export function buildTerms(draft: GeneratorDraftV1): PolicyDocument {
  const app = appName(draft)
  const provider = controllerName(draft)
  const sections: DocumentSection[] = []
  sections.push(section("terms-acceptance", "Agreement to these terms", [`These Terms & Conditions govern your use of ${app}, provided by ${provider}, on ${platformPhrase(draft)}. By using the app, you agree to these terms from ${formatDate(draft.app.effectiveDate)}.`], [app, provider, draft.app]))
  sections.push(section("terms-eligibility", "Eligibility", [`You must be at least ${draft.app.minimumAge} years old to use the app. If applicable law requires a parent or guardian to accept these terms for you, you may use the app only after they do so.`], draft.app.minimumAge))
  sections.push(section("terms-license", "Licence to use the app", [
    draft.terms.openSource
      ? `Code identified as open source is made available under the ${draft.terms.licenseName || "identified open-source"} licence. Other app materials remain subject to these terms.`
      : "We grant you a limited, personal, non-exclusive, non-transferable, revocable licence to install and use the app for its intended purpose, subject to these terms.",
    "Except where applicable law or an identified open-source licence permits it, you must not copy, sell, sublicense, reverse engineer, interfere with, or create derivative works from the app.",
  ], [draft.terms.openSource, draft.terms.licenseName]))
  sections.push(section("terms-ip", "Intellectual property", [`${provider} and its licensors retain their rights in the app, including its software, design, names, and branding. These terms do not transfer ownership to you.`], provider))
  if (draft.features.accounts) sections.push(section("terms-accounts", "Accounts", ["You must provide accurate account information, keep credentials secure, and notify us of suspected unauthorised use. You are responsible for activity carried out through your account unless applicable law provides otherwise."], draft.features.accounts))
  sections.push(section("terms-use", "Acceptable use", ["Use the app lawfully and do not damage, disrupt, misuse, or attempt unauthorised access to the app or another person's information."], app, ["Do not introduce malware, automate abusive requests, or bypass technical limits", "Do not infringe intellectual-property, privacy, or other legal rights", "Do not use the app for fraud, harassment, unlawful content, or dangerous activity", "Do not impersonate another person or misrepresent your relationship with us"]))
  if (draft.terms.userContent) sections.push(section("terms-content", "User content", ["You retain ownership of content you submit. You grant us a non-exclusive licence to host, reproduce, and display it only as needed to operate and improve the app. You must have the rights needed to submit it.", "We may restrict content that violates these terms or applicable law. You may contact us to report content or request review of a moderation decision."], draft.terms.userContent))
  if (draft.services.length) sections.push(section("terms-third-parties", "Third-party services", ["The app may interoperate with the providers identified in the Privacy Policy. Their services and terms are controlled independently, and we are not responsible for matters outside our reasonable control."], draft.services))
  if (draft.terms.purchases || draft.terms.subscriptions) sections.push(section("terms-payments", "Purchases and subscriptions", [
    draft.terms.subscriptions ? "Subscription price, billing period, renewal, and cancellation information will be shown before purchase. Manage or cancel store-billed subscriptions through the relevant app-store account." : "Prices and payment terms will be shown before you confirm a purchase.",
    "Taxes, refunds, and mandatory consumer rights are handled under the applicable store terms and law. Nothing here removes rights that cannot lawfully be excluded.",
  ], [draft.terms.purchases, draft.terms.subscriptions]))
  sections.push(section("terms-availability", "Availability and updates", ["The app may require a compatible device and internet connection. We may change, update, suspend, or discontinue features, but will respect mandatory consumer rights and provide notice where required."], [draft.app.platforms, draft.app.businessModel]))
  sections.push(section("terms-termination", "Suspension and termination", ["We may restrict or end access for a material breach, unlawful conduct, security risk, or harm to others. Where appropriate, we will provide notice and an opportunity to remedy the issue. On termination, the licence granted by these terms ends."], draft.features.accounts))
  sections.push(section("terms-disclaimer", "Disclaimers", ["The app is provided with reasonable care, but availability may be interrupted and results may not always be error-free. Nothing in these terms excludes warranties or remedies that cannot be excluded under applicable consumer law."], app))
  sections.push(section("terms-liability", "Liability", ["To the extent permitted by law, neither party is responsible for indirect or unforeseeable loss. Nothing limits liability for fraud, death or personal injury caused by negligence, or any other liability that law does not permit to be limited."], provider))
  sections.push(section("terms-law", "Governing law and disputes", [`These terms are governed by ${draft.terms.governingLaw || "the applicable law"}, without removing mandatory protections available where you live. Disputes may be brought before ${draft.terms.jurisdiction || "a court with jurisdiction under applicable law"}.`], [draft.terms.governingLaw, draft.terms.jurisdiction]))
  sections.push(section("terms-changes", "Changes to these terms", ["We may update these terms when the app or applicable requirements change. We will publish the revised terms with a new effective date and provide additional notice where required."], draft.app.effectiveDate))
  sections.push(section("terms-contact", "Contact", [`Questions about these terms can be sent to ${draft.controller.email || "the provider contact identified in the Privacy Policy"}.`], draft.controller.email))
  return { type: "terms", title: `${app} Terms & Conditions`, effectiveDate: draft.app.effectiveDate, sections }
}

export function buildStoreChecklist(draft: GeneratorDraftV1): StoreChecklist {
  const categories = Array.from(new Set(draft.processingActivities.flatMap((activity) => activity.categories)))
  const shared = draft.processingActivities.some((activity) => activity.shared)
  const warnings: string[] = []
  if (draft.services.length && !draft.processingActivities.length) warnings.push("Verify every selected SDK before declaring that no data is collected.")
  if (!draft.app.website) warnings.push("Apple and Google require a publicly accessible privacy-policy URL; upload the HTML export to your website.")
  if (draft.features.behavioralTracking) warnings.push("Tracking declarations and platform consent requirements need additional review.")
  return {
    apple: categories.length ? [`Declare collected categories: ${categories.join(", ")}.`, `Data linked to users: verify against account and identifier practices.`, `Tracking: ${draft.features.behavioralTracking ? "Yes" : "No, based on these answers"}.`] : ["No data collected may apply, subject to SDK verification.", "Tracking: No."],
    google: categories.length ? [`Data collected: ${categories.join(", ")}.`, `Data shared: ${shared ? "Yes — review each declared recipient" : "No, based on these answers"}.`, `Encryption in transit: ${draft.features.encryptionInTransit ? "Declared" : "Not declared"}.`, `Deletion method: ${draft.features.deletionMethod || "Not provided"}.`] : ["No data collected or shared may apply, subject to SDK verification.", "A privacy-policy URL is still required."],
    warnings,
  }
}

export function buildBundle(draft: GeneratorDraftV1, generatedAt = new Date().toISOString()): PolicyBundleV1 {
  const documents = draft.documents.map((type) => type === "privacy" ? buildPrivacyPolicy(draft) : buildTerms(draft))
  return { schemaVersion: 1, templateVersion: TEMPLATE_VERSION, generatedAt, profile: draft, documents, storeChecklist: buildStoreChecklist(draft) }
}

export function resolvedSectionText(draft: GeneratorDraftV1, value: DocumentSection): string {
  const override = draft.overrides[value.id]
  if (override) return override.content
  return [...value.paragraphs, ...(value.bullets?.map((bullet) => `• ${bullet}`) ?? [])].join("\n\n")
}

export function staleOverrideIds(draft: GeneratorDraftV1, documents: PolicyDocument[]): string[] {
  const current = new Map(documents.flatMap((document) => document.sections.map((value) => [value.id, value.dependencyHash])))
  return Object.entries(draft.overrides).filter(([id, override]) => current.get(id) !== override.baseHash).map(([id]) => id)
}
